/* AQuIP modules: shared helpers
   stages (Pre-Lab / Lab / Post-Lab / Teacher), missions, journal, vocabulary, quizzes and checks,
   polls, myth-or-fact cards, research bench (experiments, data table, chart) and poster builder */
(function () {
  'use strict';
  var M = window.M = {};
  var page = document.body.dataset.page || 'mod';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('aquip:' + page + ':' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('aquip:' + page + ':' + k, JSON.stringify(v)); } catch (e) {} }
  };
  M.store = store;
  M.$ = function (s, r) { return (r || document).querySelector(s); };
  M.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  M.h = function (tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; };
  var esc = M.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- theme (shared with the main site) ---------- */
  var tb = M.$('#themeBtn');
  function syncTheme() { if (tb) tb.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark'); }
  if (tb) tb.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('fil-theme', next); } catch (e) {}
    syncTheme(); M.redraw();
  });
  syncTheme();
  var pb = M.$('#printBtn'); if (pb) pb.addEventListener('click', function () { document.body.classList.add('print-all'); M.$$('details.acc').forEach(function (d) { d.open = true; }); window.print(); });
  window.addEventListener('afterprint', function () { document.body.classList.remove('print-all', 'print-poster'); });

  /* ---------- redraw hooks ---------- */
  var drawers = [];
  M.onDraw = function (f) { drawers.push(f); };
  M.redraw = function () { drawers.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); };
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(M.redraw, 120); });
  M.css = function (name) { return getComputedStyle(document.body).getPropertyValue(name).trim(); };
  M.fit = function (cv, aspect, minH) {
    var w = cv.clientWidth || cv.parentNode.clientWidth || 300;
    var h = Math.max(minH || 0, Math.round(w * aspect));
    var r = window.devicePixelRatio || 1;
    cv.style.height = h + 'px';
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    var x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
    return { x: x, w: w, h: h };
  };
  M.rng = function (seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  var toast = M.h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toast);
  var tt; M.toast = function (msg) { toast.innerHTML = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 3200); };

  /* ---------- stages ---------- */
  var tabs = M.$$('.stage-tab'), panels = M.$$('.stage');
  M.go = function (st, noScroll) {
    if (!M.$('.stage[data-stage="' + st + '"]')) st = tabs[0] && tabs[0].dataset.stage;
    tabs.forEach(function (t) { var on = t.dataset.stage === st; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panels.forEach(function (p) { p.hidden = p.dataset.stage !== st; });
    if (history.replaceState) history.replaceState(null, '', '#' + st);
    store.set('stage', st);
    if (!noScroll) { var bar = M.$('.stage-bar'); if (bar) window.scrollTo({ top: bar.getBoundingClientRect().top + window.scrollY - 62, behavior: 'instant' }); }
    requestAnimationFrame(M.redraw);
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { M.go(t.dataset.stage); });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); M.go(n.dataset.stage, true); } });
  });
  M.$$('[data-go]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); M.go(b.dataset.go); var to = b.dataset.to && M.$(b.dataset.to); if (to) setTimeout(function () { to.scrollIntoView({ behavior: 'instant' }); window.scrollBy(0, -120); }, 30); }); });
  M.startStage = function () {
    var h = location.hash.slice(1);
    var st = M.$('.stage[data-stage="' + h + '"]') ? h : (store.get('stage', null) || (tabs[0] && tabs[0].dataset.stage));
    var anchor = !M.$('.stage[data-stage="' + h + '"]') && h && M.$('#' + h);
    if (anchor) { var p = anchor.closest('.stage'); if (p) st = p.dataset.stage; }
    M.go(st, true);
    if (anchor) setTimeout(function () { anchor.scrollIntoView(); }, 50);
  };

  /* ---------- missions ---------- */
  var done = store.get('missions', {});
  var all = []; // [id, stage]
  M.missions = function (ul, list, stage) {
    stage = stage || (ul.closest('.stage') ? ul.closest('.stage').dataset.stage : '');
    list.forEach(function (m) {
      all.push([m[0], stage]);
      var li = M.h('li', { 'data-m': m[0] }, '<i aria-hidden="true">✓</i><span>' + m[1] + '</span>');
      if (done[m[0]]) li.classList.add('done');
      ul.appendChild(li);
    });
    updProg();
  };
  M.isDone = function (id) { return !!done[id]; };
  M.done = function (id) {
    if (done[id]) return;
    done[id] = 1; store.set('missions', done);
    M.$$('[data-m="' + id + '"]').forEach(function (li) { li.classList.add('done'); });
    var li = M.$('[data-m="' + id + '"]');
    if (li) M.toast('⭐ Mission complete: ' + esc(li.textContent.slice(1)));
    updProg();
  };
  function updProg() {
    var n = all.filter(function (k) { return done[k[0]]; }).length;
    M.$$('[data-prog-n]').forEach(function (b) { b.textContent = n + '/' + all.length; });
    M.$$('[data-prog-bar]').forEach(function (b) { b.style.width = (all.length ? 100 * n / all.length : 0) + '%'; });
    tabs.forEach(function (t) {
      var mine = all.filter(function (k) { return k[1] === t.dataset.stage; });
      var c = M.$('.cnt', t); if (!c || !mine.length) return;
      var d = mine.filter(function (k) { return done[k[0]]; }).length;
      c.textContent = d + '/' + mine.length; t.classList.toggle('complete', d === mine.length);
    });
  }
  M.$$('[data-reset]').forEach(function (rs) { rs.addEventListener('click', function () {
    if (!confirm('Clear your missions, answers, notes and experiment data for this module on this device?')) return;
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('aquip:' + page + ':') === 0) localStorage.removeItem(k); }); } catch (e) {}
    location.hash = ''; location.reload();
  }); });

  /* ---------- journal fields ---------- */
  M.bindSave = function (root) {
    M.$$('[data-save]', root).forEach(function (el) {
      if (el._bound) return; el._bound = 1;
      var k = 'j:' + el.dataset.save;
      var v = store.get(k, null); if (v != null) el.value = v;
      var t; el.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { store.set(k, el.value); }, 250); });
    });
  };
  M.val = function (key) { var el = M.$('[data-save="' + key + '"]'); return el ? el.value.trim() : store.get('j:' + key, ''); };
  M.bindSave(document);

  /* ---------- vocabulary flip cards ---------- */
  M.vocab = function (el, items) {
    items.forEach(function (it) {
      var b = M.h('button', { class: 'vcard', type: 'button', 'aria-label': it[0] + ': show meaning' },
        '<div class="in"><div class="f"><b>' + it[0] + '</b><small>Tap to flip ↻</small></div><div class="b"><span>' + it[1] + '</span>' + (it[2] ? '<em>' + it[2] + '</em>' : '') + '</div></div>');
      b.addEventListener('click', function () {
        b.classList.toggle('flip'); b.setAttribute('aria-label', it[0] + (b.classList.contains('flip') ? ': ' + it[1].replace(/<[^>]+>/g, '') : ': show meaning'));
        var n = M.$$('.vcard.flip', el).length; if (n >= Math.min(items.length, 8)) M.done(el.dataset.mission || 'vocab');
      });
      el.appendChild(b);
    });
  };

  /* ---------- quiz / quick check ---------- */
  // opts: key (storage), mission (id), pass (fraction), compact
  M.quiz = function (el, items, scoreEl, opts) {
    opts = opts || {}; var key = opts.key || 'quiz', pass = opts.pass == null ? 0.8 : opts.pass;
    var ans = store.get(key, {});
    function score() {
      var n = 0, a = 0; items.forEach(function (q, i) { if (ans[i] != null) { a++; if (ans[i] === q[2]) n++; } });
      if (scoreEl) {
        scoreEl.innerHTML = '<span>Score</span><b>' + n + '/' + items.length + '</b><span class="note">' + (a < items.length ? (items.length - a) + ' to go. Only your first answer counts.' : (n === items.length ? 'Perfect score! 🎉' : 'Done. Read the explanations for any you missed.')) + '</span>' +
          (a ? '<button class="btn sm ghost" type="button">Try again</button>' : '');
        var r = M.$('button', scoreEl); if (r) r.onclick = function () { ans = {}; store.set(key, ans); el.innerHTML = ''; build(); score(); };
      }
      if (a === items.length && n >= Math.ceil(items.length * pass) && opts.mission) M.done(opts.mission);
    }
    function build() {
      items.forEach(function (q, i) {
        var d = M.h('div', { class: 'qz' + (opts.compact ? ' sm' : '') }, '<p class="q">' + (items.length > 1 ? (i + 1) + '. ' : '') + q[0] + '</p><div class="opts"></div><div class="why" hidden></div>');
        var opt = M.$('.opts', d), why = M.$('.why', d);
        q[1].forEach(function (o, j) {
          var b = M.h('button', { class: 'o', type: 'button' }, '<span class="k">' + String.fromCharCode(65 + j) + '</span>' + o);
          b.addEventListener('click', function () { if (ans[i] == null) { ans[i] = j; store.set(key, ans); } show(); score(); });
          opt.appendChild(b);
        });
        function show() {
          M.$$('button.o', d).forEach(function (b, j) { b.disabled = true; if (j === q[2]) b.classList.add('right'); else if (j === ans[i]) b.classList.add('wrong'); });
          why.hidden = false; why.innerHTML = (ans[i] === q[2] ? '<b>✅ Correct.</b> ' : '<b>❌ Not quite.</b> ') + q[3];
        }
        if (ans[i] != null) show();
        el.appendChild(d);
      });
    }
    build(); score();
  };

  /* ---------- poll: tap all that apply, then reveal ---------- */
  M.poll = function (el, opts, reveal, mission) {
    var sel = store.get('poll:' + el.id, []);
    var wrap = M.h('div', { class: 'poll' }); el.appendChild(wrap);
    opts.forEach(function (o, i) {
      var b = M.h('button', { class: 'chip big' + (sel.indexOf(i) >= 0 ? ' on' : ''), type: 'button', 'aria-pressed': sel.indexOf(i) >= 0 }, o);
      b.addEventListener('click', function () { var k = sel.indexOf(i); if (k >= 0) sel.splice(k, 1); else sel.push(i); store.set('poll:' + el.id, sel); b.classList.toggle('on'); b.setAttribute('aria-pressed', k < 0); });
      wrap.appendChild(b);
    });
    var r = M.h('button', { class: 'btn sm pc', type: 'button' }, 'Reveal'), out = M.h('div', { class: 'callout', hidden: '' }, reveal);
    r.addEventListener('click', function () { out.hidden = false; if (mission) M.done(mission); });
    el.appendChild(M.h('div', { class: 'btn-row', style: 'margin-top:12px' })).appendChild(r); el.appendChild(out);
  };

  /* ---------- myth or fact cards ---------- */
  M.mythFact = function (el, items, mission) {
    var got = store.get('mf:' + el.id, {});
    items.forEach(function (it, i) {
      var c = M.h('div', { class: 'mf' }, '<p class="st">“' + it[0] + '”</p><div class="btn-row"><button class="btn sm ghost" type="button">🙅 Myth</button><button class="btn sm ghost" type="button">✅ Fact</button></div><p class="why" hidden></p>');
      var bs = M.$$('button', c), why = M.$('.why', c);
      function show(pick) {
        var ok = pick === it[1]; c.classList.add(ok ? 'right' : 'wrong');
        bs.forEach(function (b) { b.disabled = true; }); bs[it[1] ? 1 : 0].classList.add('pc');
        why.hidden = false; why.innerHTML = '<b>' + (ok ? 'Nice!' : 'Surprise!') + ' It’s a ' + (it[1] ? 'fact' : 'myth') + '.</b> ' + it[2];
      }
      bs.forEach(function (b, j) { b.addEventListener('click', function () { got[i] = j === 1; store.set('mf:' + el.id, got); show(j === 1); if (Object.keys(got).length === items.length && mission) M.done(mission); }); });
      if (got[i] != null) show(got[i]);
      el.appendChild(c);
    });
  };

  /* ---------- research bench ----------
     cfg: { el, vars:[{id,label,type:'range'|'select',min,max,step,def,opts:[[v,label]],fmt}], metrics:[{id,label}],
            run(params) -> {metricId: value}, theory(params, metricId) -> value|null, trialsLabel, mission } */
  M.bench = function (cfg) {
    var el = cfg.el, rows = store.get('bench', []), st = store.get('benchSet', {});
    var params = {}; cfg.vars.forEach(function (v) { params[v.id] = st[v.id] != null ? st[v.id] : v.def; });
    var xv = st.x || cfg.vars[0].id, mv = st.m || cfg.metrics[0].id;
    el.innerHTML = '<div class="bench-ctrl"></div><div class="btn-row" style="margin:12px 0"><button class="btn pc" type="button" data-n="1">▶ Run 1 trial</button><button class="btn ghost" type="button" data-n="5">Run 5 trials</button><span class="note bench-last" aria-live="polite"></span></div>' +
      '<div class="bench-grid"><div><div class="ctrl"><label>Graph: <select class="sel bx"></select> on the x-axis</label><label><select class="sel bm"></select></label></div><canvas class="cv bench-cv" aria-label="Graph of your experiment results"></canvas><p class="note">Each dot is one trial. The line connects the averages' + (cfg.theory ? '; the dashed line is the theory prediction.' : '.') + '</p></div>' +
      '<div><h4 style="margin:0 0 8px">Data table <span class="note">(<span class="bn">0</span> trials)</span></h4><div class="tbl-wrap"><table class="t bench-t"></table></div><div class="btn-row" style="margin-top:10px;gap:8px"><button class="btn sm ghost bcsv" type="button">⬇ Download CSV</button><button class="btn sm ghost bclr" type="button">Clear data</button></div></div></div>' +
      '<h4 style="margin:20px 0 8px">Summary: average of each setting</h4><div class="scroll-x"><table class="t bench-s"></table></div>';
    var ctrl = M.$('.bench-ctrl', el), refs = {};
    cfg.vars.forEach(function (v) {
      var lab = M.h('label', { class: 'bv' });
      if (v.type === 'select') {
        lab.innerHTML = '<span>' + v.label + '</span><select class="sel">' + v.opts.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select>';
        var s = M.$('select', lab); s.value = params[v.id]; refs[v.id] = { i: s }; s.addEventListener('change', function () { params[v.id] = isNaN(+s.value) ? s.value : +s.value; save(); draw(); });
      } else {
        lab.innerHTML = '<span>' + v.label + '</span><input type="range" min="' + v.min + '" max="' + v.max + '" step="' + (v.step || 1) + '" value="' + params[v.id] + '"><output>' + fmtV(v, params[v.id]) + '</output>';
        var r = M.$('input', lab), o = M.$('output', lab); refs[v.id] = { i: r, o: o }; r.addEventListener('input', function () { params[v.id] = +r.value; o.textContent = fmtV(v, +r.value); save(); draw(); });
      }
      ctrl.appendChild(lab);
    });
    function fmtV(v, x) { if (v.type === 'select') { var o = v.opts.filter(function (p) { return String(p[0]) === String(x); })[0]; return o ? o[1] : x; } return v.fmt ? v.fmt(x) : x; }
    var bx = M.$('.bx', el), bm = M.$('.bm', el);
    bx.innerHTML = cfg.vars.map(function (v) { return '<option value="' + v.id + '">' + v.label + '</option>'; }).join('');
    bm.innerHTML = cfg.metrics.map(function (m) { return '<option value="' + m.id + '">' + m.label + '</option>'; }).join('');
    bx.value = xv; bm.value = mv;
    bx.addEventListener('change', function () { xv = bx.value; save(); draw(); });
    bm.addEventListener('change', function () { mv = bm.value; save(); draw(); });
    function save() { var s = {}; for (var k in params) s[k] = params[k]; s.x = xv; s.m = mv; store.set('benchSet', s); }
    M.$$('[data-n]', el).forEach(function (b) { b.addEventListener('click', function () {
      var n = +b.dataset.n, last;
      for (var i = 0; i < n; i++) { var p = {}; for (var k in params) p[k] = params[k]; var res = cfg.run(p); for (var k2 in res) p[k2] = res[k2]; p.t = rows.length + 1; rows.push(p); last = p; }
      store.set('bench', rows);
      M.$('.bench-last', el).textContent = 'Trial ' + last.t + ': ' + cfg.metrics.map(function (m) { return m.label + ' = ' + round(last[m.id]); }).join(', ');
      if (rows.length >= 3) M.done(cfg.mission || 'bench3');
      var vals = {}; rows.forEach(function (r) { vals[r[xv]] = 1; }); if (Object.keys(vals).length >= 3 && rows.length >= 9) M.done((cfg.mission || 'bench') + '9');
      draw();
    }); });
    M.$('.bclr', el).addEventListener('click', function () { if (!rows.length || confirm('Delete all ' + rows.length + ' trials?')) { rows = []; store.set('bench', rows); draw(); } });
    M.$('.bcsv', el).addEventListener('click', function () {
      var cols = ['t'].concat(cfg.vars.map(function (v) { return v.id; }), cfg.metrics.map(function (m) { return m.id; }));
      var csv = cols.join(',') + '\n' + rows.map(function (r) { return cols.map(function (c) { return r[c]; }).join(','); }).join('\n');
      var a = M.h('a', { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: page + '-experiment.csv' }); document.body.appendChild(a); a.click(); a.remove();
    });
    function round(v) { return Math.round(v * 10) / 10; }
    function groups() {
      var g = {}; rows.forEach(function (r) { var k = r[xv]; (g[k] = g[k] || []).push(r[mv]); });
      return Object.keys(g).map(function (k) { var a = g[k], m = a.reduce(function (s, v) { return s + v; }, 0) / a.length; return { x: isNaN(+k) ? k : +k, n: a.length, mean: m, min: Math.min.apply(null, a), max: Math.max.apply(null, a) }; })
        .sort(function (a, b) { return typeof a.x === 'number' && typeof b.x === 'number' ? a.x - b.x : String(a.x) < String(b.x) ? -1 : 1; });
    }
    M.benchSummary = function () { return { rows: rows, groups: groups(), x: cfg.vars.filter(function (v) { return v.id === xv; })[0], m: cfg.metrics.filter(function (m) { return m.id === mv; })[0], fmtV: fmtV }; };
    function draw() {
      var xvar = cfg.vars.filter(function (v) { return v.id === xv; })[0], met = cfg.metrics.filter(function (m) { return m.id === mv; })[0];
      M.$('.bn', el).textContent = rows.length;
      var t = M.$('.bench-t', el);
      t.innerHTML = '<thead><tr><th>#</th>' + cfg.vars.map(function (v) { return '<th>' + v.short + '</th>'; }).join('') + cfg.metrics.map(function (m) { return '<th>' + m.short + '</th>'; }).join('') + '<th></th></tr></thead><tbody>' +
        rows.slice().reverse().map(function (r, i) { return '<tr><td>' + r.t + '</td>' + cfg.vars.map(function (v) { return '<td>' + esc(fmtV(v, r[v.id])) + '</td>'; }).join('') + cfg.metrics.map(function (m) { return '<td><b>' + round(r[m.id]) + '</b></td>'; }).join('') + '<td><button class="del" type="button" aria-label="Delete trial ' + r.t + '" data-i="' + (rows.length - 1 - i) + '">✕</button></td></tr>'; }).join('') + '</tbody>';
      M.$$('.del', t).forEach(function (b) { b.onclick = function () { rows.splice(+b.dataset.i, 1); rows.forEach(function (r, i) { r.t = i + 1; }); store.set('bench', rows); draw(); }; });
      var G = groups();
      M.$('.bench-s', el).innerHTML = '<thead><tr><th>' + xvar.label + '</th><th>Trials</th><th>Average ' + met.short + '</th><th>Lowest</th><th>Highest</th><th>Spread</th></tr></thead><tbody>' +
        (G.length ? G.map(function (g) { return '<tr><td>' + esc(fmtV(xvar, g.x)) + '</td><td>' + g.n + '</td><td><b>' + round(g.mean) + '</b></td><td>' + round(g.min) + '</td><td>' + round(g.max) + '</td><td>' + round(g.max - g.min) + '</td></tr>'; }).join('') : '<tr><td colspan="6" class="note">Run some trials to fill this table.</td></tr>') + '</tbody>';
      chart(M.$('.bench-cv', el), xvar, met, G);
    }
    function chart(cv, xvar, met, G) {
      var f = M.fit(cv, 0.62, 240), x = f.x, w = f.w, H = f.h, pad = { l: 48, r: 16, t: 16, b: 46 };
      var iw = w - pad.l - pad.r, ih = H - pad.t - pad.b, mut = M.css('--muted'), line = M.css('--line'), ink = M.css('--ink'), pc = M.css('--pc') || M.css('--brand');
      var cat = xvar.type === 'select', xs = cat ? xvar.opts.map(function (o) { return o[0]; }) : null;
      var x0 = cat ? 0 : xvar.min, x1 = cat ? xs.length - 1 : xvar.max;
      var ys = rows.map(function (r) { return r[mv]; }), yMax = met.max != null ? met.max : Math.max(10, Math.ceil(Math.max.apply(null, ys.concat([1])) * 1.15)), yMin = met.min != null ? met.min : 0;
      var X = function (v) { var i = cat ? xs.map(String).indexOf(String(v)) : v; return pad.l + (cat ? iw * (i + 0.5) / xs.length : iw * (i - x0) / ((x1 - x0) || 1)); };
      var Y = function (v) { return pad.t + ih - ih * (v - yMin) / ((yMax - yMin) || 1); };
      x.strokeStyle = line; x.fillStyle = mut; x.font = '12px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
      for (var g = 0; g <= 4; g++) { var gv = yMin + (yMax - yMin) * g / 4; x.beginPath(); x.moveTo(pad.l, Y(gv)); x.lineTo(w - pad.r, Y(gv)); x.stroke(); x.fillText(round(gv), pad.l - 6, Y(gv)); }
      x.textAlign = 'center'; x.textBaseline = 'top';
      if (cat) xs.forEach(function (v) { x.fillText(fmtV(xvar, v), X(v), pad.t + ih + 6); });
      else { var st = xvar.step || 1, inc = Math.max(st, Math.ceil((x1 - x0) / 6 / st) * st); for (var xv2 = x0; xv2 <= x1 + 1e-9; xv2 += inc) x.fillText(fmtV(xvar, Math.round(xv2 * 100) / 100), X(xv2), pad.t + ih + 6); }
      x.fillStyle = ink; x.font = '600 12.5px "Plus Jakarta Sans",sans-serif'; x.fillText(xvar.label, pad.l + iw / 2, H - 18);
      x.save(); x.translate(12, pad.t + ih / 2); x.rotate(-Math.PI / 2); x.textBaseline = 'middle'; x.fillText(met.label, 0, 0); x.restore();
      if (cfg.theory && !cat) {
        x.strokeStyle = ink; x.setLineDash([6, 5]); x.lineWidth = 1.6; x.beginPath(); var started = false;
        for (var s = 0; s <= 60; s++) { var p = {}; for (var kk in params) p[kk] = params[kk]; p[xv] = x0 + (x1 - x0) * s / 60; var tv = cfg.theory(p, mv); if (tv == null) { started = false; continue; } if (started) x.lineTo(X(p[xv]), Y(tv)); else { x.moveTo(X(p[xv]), Y(tv)); started = true; } }
        x.stroke(); x.setLineDash([]); x.lineWidth = 1;
      }
      if (G.length > 1 && !cat) { x.strokeStyle = pc; x.lineWidth = 2.5; x.beginPath(); G.forEach(function (gg, i) { if (i) x.lineTo(X(gg.x), Y(gg.mean)); else x.moveTo(X(gg.x), Y(gg.mean)); }); x.stroke(); x.lineWidth = 1; }
      rows.forEach(function (r, i) { var jit = cat ? ((i * 37) % 21 - 10) : 0; x.fillStyle = pc; x.globalAlpha = 0.45; x.beginPath(); x.arc(X(r[xv]) + jit, Y(r[mv]), 5, 0, 7); x.fill(); x.globalAlpha = 1; });
      G.forEach(function (gg) { x.fillStyle = ink; x.beginPath(); x.rect(X(gg.x) - 5, Y(gg.mean) - 5, 10, 10); x.fill(); });
      if (!rows.length) { x.fillStyle = mut; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '14px "Plus Jakarta Sans",sans-serif'; x.fillText('Your results will appear here', pad.l + iw / 2, pad.t + ih / 2); }
    }
    M.benchSet = function (o) { for (var k in o) { if (k === 'x') { xv = o.x; bx.value = xv; } else if (k === 'm') { mv = o.m; bm.value = mv; } else if (refs[k]) { params[k] = o[k]; refs[k].i.value = o[k]; if (refs[k].o) refs[k].o.textContent = fmtV(cfg.vars.filter(function (v) { return v.id === k; })[0], o[k]); } } save(); draw(); };
    M.benchCanvas = function () { return M.$('.bench-cv', el); };
    M.onDraw(draw); draw();
  };

  /* ---------- research poster ---------- */
  M.poster = function (btn, out, fields) {
    btn.addEventListener('click', function () {
      var S = M.benchSummary ? M.benchSummary() : null, img = '';
      var de = document.documentElement, was = de.dataset.theme; if (was === 'dark') { de.dataset.theme = 'light'; M.redraw(); }
      try { img = M.benchCanvas().toDataURL('image/png'); } catch (e) {}
      if (was === 'dark') { de.dataset.theme = was; M.redraw(); }
      var sum = S && S.groups.length ? '<table class="t"><thead><tr><th>' + esc(S.x.label) + '</th><th>Trials</th><th>Average ' + esc(S.m.short) + '</th><th>Spread</th></tr></thead><tbody>' + S.groups.map(function (g) { return '<tr><td>' + esc(S.fmtV(S.x, g.x)) + '</td><td>' + g.n + '</td><td>' + Math.round(g.mean * 10) / 10 + '</td><td>' + Math.round((g.max - g.min) * 10) / 10 + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="note">No data yet.</p>';
      var v = function (k, d) { return esc(M.val(k) || d || '…'); };
      out.innerHTML = '<div class="poster" id="posterSheet"><header><small>' + esc(fields.kicker) + '</small><h2>' + v('pTitle', fields.title) + '</h2><p>' + v('pTeam', 'Team members') + ' · ' + esc(fields.school) + '</p></header>' +
        '<div class="pg"><section><h3>❓ Research question</h3><p>' + v('rq', fields.rq) + '</p><h3>💡 Hypothesis</h3><p>' + v('hyp') + '</p><h3>🧪 Method</h3><p>' + v('method') + '</p><p class="note">' + (S ? S.rows.length : 0) + ' trials recorded with the AQuIP research bench.</p></section>' +
        '<section><h3>📊 Results</h3>' + (img ? '<img alt="Graph of results" src="' + img + '">' : '') + sum + '<p>' + v('results') + '</p></section>' +
        '<section><h3>✅ Conclusion</h3><p>' + v('concl') + '</p><h3>⚠️ Limitations</h3><p>' + v('limits') + '</p><h3>📣 ' + esc(fields.recLabel) + '</h3><p>' + v('rec') + '</p></section></div></div>' +
        '<div class="btn-row no-print" style="margin-top:14px"><button class="btn pc" type="button" id="posterPrint">🖨 Print or save poster as PDF</button></div>';
      out.hidden = false;
      M.$('#posterPrint').onclick = function () { document.body.classList.add('print-poster'); window.print(); };
      M.done('poster');
      out.scrollIntoView({ behavior: 'smooth' });
    });
  };

  /* ---------- bar chart helper ---------- */
  M.bars = function (c, w, h, data, opt) {
    opt = opt || {};
    var x = c, pad = { l: 40, r: 12, t: 16, b: 34 }, ink = M.css('--ink'), mut = M.css('--muted'), line = M.css('--line');
    var iw = w - pad.l - pad.r, ih = h - pad.t - pad.b, max = opt.max || 1;
    x.strokeStyle = line; x.fillStyle = mut; x.font = '12px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
    for (var g = 0; g <= 4; g++) { var gy = pad.t + ih - ih * g / 4; x.beginPath(); x.moveTo(pad.l, gy); x.lineTo(w - pad.r, gy); x.stroke(); x.fillText(Math.round(max * g / 4 * 100) + '%', pad.l - 6, gy); }
    var n = data.length, bw = Math.min(90, iw / n * 0.6);
    data.forEach(function (d, i) {
      var cx = pad.l + iw * (i + 0.5) / n, bh = ih * Math.min(1, d.v / max);
      x.fillStyle = d.c; x.beginPath(); if (x.roundRect) x.roundRect(cx - bw / 2, pad.t + ih - bh, bw, bh, [6, 6, 0, 0]); else x.rect(cx - bw / 2, pad.t + ih - bh, bw, bh); x.fill();
      x.fillStyle = ink; x.textAlign = 'center'; x.font = '600 13px "Plus Jakarta Sans",sans-serif';
      x.fillText(d.label, cx, h - pad.b + 16);
      if (d.v > 0 || opt.showZero) x.fillText(Math.round(d.v * 1000) / 10 + '%', cx, Math.max(pad.t + 8, pad.t + ih - bh - 10));
      if (d.e != null) { var ey = pad.t + ih - ih * d.e / max; x.strokeStyle = ink; x.setLineDash([5, 4]); x.lineWidth = 2; x.beginPath(); x.moveTo(cx - bw / 2 - 8, ey); x.lineTo(cx + bw / 2 + 8, ey); x.stroke(); x.setLineDash([]); x.lineWidth = 1; }
    });
  };
})();
