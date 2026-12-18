/* AQuIP modules: shared helpers (theme, missions, journal, vocabulary, quiz, canvas) */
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

  /* theme: shares the main site's setting */
  var tb = M.$('#themeBtn');
  function syncTheme() { if (tb) tb.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark'); }
  if (tb) tb.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('fil-theme', next); } catch (e) {}
    syncTheme(); M.redraw();
  });
  syncTheme();
  var pb = M.$('#printBtn'); if (pb) pb.addEventListener('click', function () { M.$$('details.acc').forEach(function (d) { d.open = true; }); window.print(); });

  /* redraw hooks (theme changes, resizes) */
  var drawers = [];
  M.onDraw = function (f) { drawers.push(f); };
  M.redraw = function () { drawers.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); };
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(M.redraw, 120); });

  /* colors from CSS */
  M.css = function (name) { return getComputedStyle(document.body).getPropertyValue(name).trim(); };

  /* canvas sized to its CSS box at device pixel ratio */
  M.fit = function (cv, aspect, minH) {
    var w = cv.clientWidth || cv.parentNode.clientWidth;
    var h = Math.max(minH || 0, Math.round(w * aspect));
    var r = window.devicePixelRatio || 1;
    cv.style.height = h + 'px';
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    var x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
    return { x: x, w: w, h: h };
  };

  /* seeded random */
  M.rng = function (seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  /* toast */
  var toast = M.h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toast);
  var tt; M.toast = function (msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 3200); };

  /* missions: each lab lists its own, progress counts all of them */
  var done = store.get('missions', {});
  var all = [];
  M.missions = function (ul, list) {
    list.forEach(function (m) {
      all.push(m[0]);
      var li = M.h('li', { 'data-m': m[0] }, '<i aria-hidden="true">✓</i><span>' + m[1] + '</span>');
      if (done[m[0]]) li.classList.add('done');
      ul.appendChild(li);
    });
    updProg();
  };
  M.done = function (id) {
    if (done[id]) return;
    done[id] = 1; store.set('missions', done);
    var li = M.$('[data-m="' + id + '"]');
    if (li) { li.classList.add('done'); M.toast('Mission complete: ' + li.textContent.slice(1)); }
    updProg();
  };
  function updProg() {
    var n = all.filter(function (k) { return done[k]; }).length;
    var b = M.$('#progN'); if (b) b.textContent = n + '/' + all.length;
    var bar = M.$('#progBar'); if (bar) bar.style.width = (all.length ? 100 * n / all.length : 0) + '%';
  }
  var rs = M.$('#progReset'); if (rs) rs.addEventListener('click', function () {
    if (!confirm('Clear your missions, quiz answers and notes for this module on this device?')) return;
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('aquip:' + page + ':') === 0) localStorage.removeItem(k); }); } catch (e) {}
    location.reload();
  });

  /* journal fields: saved on this device only */
  M.$$('[data-save]').forEach(function (el) {
    var k = 'j:' + el.dataset.save;
    var v = store.get(k, null); if (v != null) el.value = v;
    var t; el.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { store.set(k, el.value); el.dispatchEvent(new Event('saved')); }, 300); });
  });

  /* vocabulary flip cards */
  M.vocab = function (el, items) {
    items.forEach(function (it) {
      var b = M.h('button', { class: 'vcard', type: 'button', 'aria-label': it[0] + ': show meaning' },
        '<div class="in"><div class="f"><b>' + it[0] + '</b><small>Tap to flip</small></div><div class="b"><span>' + it[1] + '</span>' + (it[2] ? '<em>' + it[2] + '</em>' : '') + '</div></div>');
      b.addEventListener('click', function () { b.classList.toggle('flip'); b.setAttribute('aria-label', it[0] + (b.classList.contains('flip') ? ': ' + it[1].replace(/<[^>]+>/g, '') : ': show meaning')); });
      el.appendChild(b);
    });
  };

  /* quiz: first answer counts, explanation shows after any answer */
  M.quiz = function (el, items, scoreEl) {
    var ans = store.get('quiz', {});
    function score() {
      var n = 0, a = 0; items.forEach(function (q, i) { if (ans[i] != null) { a++; if (ans[i] === q[2]) n++; } });
      scoreEl.innerHTML = '<span>Score</span><b>' + n + '/' + items.length + '</b><span class="note">' + (a < items.length ? (items.length - a) + ' question' + (items.length - a === 1 ? '' : 's') + ' left. Only your first answer counts.' : (n === items.length ? 'Perfect score!' : 'Done. Read the explanations for the ones you missed.')) + '</span>' +
        (a ? '<button class="btn sm ghost" type="button" id="qReset">Try again</button>' : '');
      var r = M.$('#qReset', scoreEl); if (r) r.onclick = function () { ans = {}; store.set('quiz', ans); el.innerHTML = ''; build(); score(); };
      if (a === items.length && n >= Math.ceil(items.length * 0.8)) M.done('quiz');
    }
    function build() {
      items.forEach(function (q, i) {
        var d = M.h('div', { class: 'qz' }, '<p class="q">' + (i + 1) + '. ' + q[0] + '</p><div class="opts"></div><div class="why" hidden></div>');
        var opts = M.$('.opts', d), why = M.$('.why', d);
        q[1].forEach(function (o, j) {
          var b = M.h('button', { class: 'o', type: 'button' }, String.fromCharCode(65 + j) + '. ' + o);
          b.addEventListener('click', function () { if (ans[i] == null) { ans[i] = j; store.set('quiz', ans); } show(); score(); });
          opts.appendChild(b);
        });
        function show() {
          M.$$('button.o', d).forEach(function (b, j) { b.disabled = true; if (j === q[2]) b.classList.add('right'); else if (j === ans[i]) b.classList.add('wrong'); });
          why.hidden = false; why.innerHTML = (ans[i] === q[2] ? '<b>Correct.</b> ' : '<b>Not quite.</b> ') + q[3];
        }
        if (ans[i] != null) show();
        el.appendChild(d);
      });
    }
    build(); score();
  };

  /* table of contents highlight */
  var links = M.$$('.toc a');
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(function (a) { var s = M.$(a.getAttribute('href')); if (s) io.observe(s); });
  }

  /* simple bar chart: values with optional expected markers */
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
      if (d.v > 0 || opt.showZero) { x.fillText(Math.round(d.v * 1000) / 10 + '%', cx, Math.max(pad.t + 8, pad.t + ih - bh - 10)); }
      if (d.e != null) { var ey = pad.t + ih - ih * d.e / max; x.strokeStyle = ink; x.setLineDash([5, 4]); x.lineWidth = 2; x.beginPath(); x.moveTo(cx - bw / 2 - 8, ey); x.lineTo(cx + bw / 2 + 8, ey); x.stroke(); x.setLineDash([]); x.lineWidth = 1; }
    });
  };
})();
