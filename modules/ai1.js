/* AI Module 1: How Machines Learn. Leaf images are drawn in the browser; features are measured from their pixels. */
(function () {
  'use strict';
  var $ = M.$, $$ = M.$$, h = M.h;
  var GREEN = '#0FA968', BROWN = '#B8641E';

  /* ---------- leaves ---------- */
  // kind: 'h' healthy, 'g' healthy golden variety (new farm), 's' spotted, 'm' mildly spotted
  function makeLeaf(seed, kind) {
    var r = M.rng(seed * 7919 + 13);
    var L = { seed: seed, kind: kind, truth: (kind === 's' || kind === 'm') ? 'S' : 'H', rot: (r() - 0.5) * 0.7, w: 0.27 + r() * 0.08, spots: [] };
    var j = function (a) { return Math.round(a + (r() - 0.5) * 22); };
    if (kind === 'h') L.col = [j(55), j(140), j(50)];
    else if (kind === 'g') L.col = [j(162), j(176), j(58)];
    else L.col = [j(98), j(146), j(52)];
    var n = kind === 's' ? 5 + Math.floor(r() * 9) : kind === 'm' ? 2 + Math.floor(r() * 2) : (r() < 0.3 ? 1 : 0);
    var big = kind === 's' ? 0.05 + r() * 0.04 : kind === 'm' ? 0.03 + r() * 0.015 : 0.016;
    for (var i = 0; i < n; i++) L.spots.push([0.5 + (r() - 0.5) * L.w * 1.3, 0.22 + r() * 0.6, big * (0.55 + r() * 0.7)]);
    return L;
  }
  function leafPath(x, s, L) {
    x.beginPath(); x.moveTo(0.5 * s, 0.9 * s);
    x.bezierCurveTo((0.5 - L.w * 1.25) * s, 0.72 * s, (0.5 - L.w) * s, 0.25 * s, 0.5 * s, 0.07 * s);
    x.bezierCurveTo((0.5 + L.w) * s, 0.25 * s, (0.5 + L.w * 1.25) * s, 0.72 * s, 0.5 * s, 0.9 * s);
    x.closePath();
  }
  function drawLeaf(x, s, L) {
    x.save(); x.translate(s / 2, s / 2); x.rotate(L.rot); x.translate(-s / 2, -s / 2);
    var c = L.col;
    x.strokeStyle = 'rgb(' + (c[0] - 25) + ',' + (c[1] - 45) + ',' + (c[2] - 20) + ')'; x.lineWidth = Math.max(1, s * 0.025);
    x.beginPath(); x.moveTo(0.5 * s, 0.9 * s); x.lineTo(0.5 * s, 0.98 * s); x.stroke();
    leafPath(x, s, L); x.fillStyle = 'rgb(' + c + ')'; x.fill();
    x.save(); leafPath(x, s, L); x.clip();
    x.strokeStyle = 'rgba(255,255,230,.35)'; x.lineWidth = Math.max(0.6, s * 0.012);
    x.beginPath(); x.moveTo(0.5 * s, 0.9 * s); x.lineTo(0.5 * s, 0.1 * s);
    for (var v = 0; v < 5; v++) { var vy = 0.78 - v * 0.13; x.moveTo(0.5 * s, vy * s); x.lineTo(0.3 * s, (vy - 0.1) * s); x.moveTo(0.5 * s, vy * s); x.lineTo(0.7 * s, (vy - 0.1) * s); }
    x.stroke();
    L.spots.forEach(function (p) {
      x.fillStyle = 'rgba(206,176,60,.75)'; x.beginPath(); x.arc(p[0] * s, p[1] * s, p[2] * s * 1.45, 0, 7); x.fill();
      x.fillStyle = 'rgb(112,64,28)'; x.beginPath(); x.arc(p[0] * s, p[1] * s, p[2] * s, 0, 7); x.fill();
      x.fillStyle = 'rgb(70,38,18)'; x.beginPath(); x.arc(p[0] * s, p[1] * s, p[2] * s * 0.45, 0, 7); x.fill();
    });
    x.restore(); x.restore();
  }
  // features measured from pixels, as a vision model would
  var off = document.createElement('canvas'); off.width = off.height = 72; var ox = off.getContext('2d', { willReadFrequently: true });
  function features(L) {
    ox.clearRect(0, 0, 72, 72); drawLeaf(ox, 72, L);
    var d = ox.getImageData(0, 0, 72, 72).data, n = 0, brown = 0, gsum = 0;
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 200) continue;
      var R = d[i], G = d[i + 1], B = d[i + 2]; n++;
      gsum += G / (R + G + B + 1);
      if (R > G * 1.02) brown++;
    }
    L.spot = brown / n; L.green = gsum / n; return L;
  }
  function leafCanvas(L, px) {
    var c = document.createElement('canvas'), r = window.devicePixelRatio || 1; px = px || 72;
    c.width = c.height = px * r; c.setAttribute('aria-hidden', 'true');
    var x = c.getContext('2d'); x.scale(r, r); drawLeaf(x, px, L); return c;
  }
  function set(seed0, kinds) { var out = []; kinds.forEach(function (k, i) { out.push(features(makeLeaf(seed0 + i, k))); }); return out; }
  function rep(k, n) { var a = []; while (n--) a.push(k); return a; }
  function shuffle(a, seed) { var r = M.rng(seed); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var farmA = shuffle(set(100, rep('h', 11).concat(rep('s', 9), rep('m', 4))), 5);           // Lab 1: the home farm
  var farmB = shuffle(set(300, rep('h', 4).concat(rep('g', 8), rep('s', 7), rep('m', 5))), 9); // Lab 1: a new farm
  var pool = shuffle(set(500, rep('h', 12).concat(rep('g', 5), rep('s', 11), rep('m', 4))), 3); // Lab 2 training pool
  var test = shuffle(set(800, rep('h', 7).concat(rep('g', 6), rep('s', 7), rep('m', 4))), 11);  // Lab 2 test set
  var pct = function (v) { return Math.round(v * 1000) / 10 + '%'; };

  /* ---------- Lab 1: rules vs learning ---------- */
  var l1 = { T: 18, useG: false, G: 46, data: farmA, farm: 'A' };
  var g1 = $('#l1Leaves');
  function rule(L) { return (L.spot * 100 > l1.T || (l1.useG && L.green * 100 < l1.G)) ? 'S' : 'H'; }
  function acc(data, f) { var c = 0; data.forEach(function (L) { if (f(L) === L.truth) c++; }); return c / data.length; }
  function drawL1() {
    g1.innerHTML = '';
    l1.data.forEach(function (L) {
      var p = rule(L), ok = p === L.truth;
      var d = h('div', { class: 'leaf ' + (ok ? 'ok' : 'no'), title: 'Spot coverage ' + pct(L.spot) + ', greenness ' + pct(L.green) + '. Rule says ' + (p === 'S' ? 'spotted' : 'healthy') + (ok ? ' (correct)' : ' (wrong)') });
      d.appendChild(leafCanvas(L)); d.appendChild(h('span', { class: 'lb' }, (p === 'S' ? 'Spotted' : 'Healthy') + (ok ? ' ✓' : ' ✗')));
      g1.appendChild(d);
    });
    var a = acc(l1.data, rule);
    $('#l1Acc').textContent = pct(a);
    $('#l1Acc').parentNode.className = a >= 0.9 ? 'good' : a < 0.75 ? 'bad' : '';
    $('#l1Wrong').textContent = Math.round((1 - a) * l1.data.length);
    $('#l1Rule').innerHTML = '<b>IF</b> spot coverage &gt; ' + l1.T + '% ' + (l1.useG ? '<b>OR</b> greenness &lt; ' + l1.G + '% ' : '') + '<b>THEN</b> “spotted” <b>ELSE</b> “healthy”';
    $('#l1Farm').textContent = l1.farm === 'A' ? 'Home farm (24 leaves)' : 'New farm (24 leaves, a golden-green variety)';
    if (l1.farm === 'A' && a >= 0.9) M.done('a-rule');
    drawCurve();
  }
  function drawCurve() {
    var cv = $('#l1Curve'), f = M.fit(cv, 0.42, 170), x = f.x, w = f.w, H = f.h, pad = { l: 42, r: 14, t: 14, b: 32 };
    var iw = w - pad.l - pad.r, ih = H - pad.t - pad.b, ink = M.css('--ink'), mut = M.css('--muted'), line = M.css('--line'), pc = M.css('--ai');
    x.font = '12px "Plus Jakarta Sans",sans-serif'; x.fillStyle = mut; x.strokeStyle = line; x.textAlign = 'right'; x.textBaseline = 'middle';
    for (var g = 0; g <= 4; g++) { var y = pad.t + ih - ih * g / 4; x.beginPath(); x.moveTo(pad.l, y); x.lineTo(w - pad.r, y); x.stroke(); x.fillText(25 * g + '%', pad.l - 6, y); }
    x.textAlign = 'center'; for (var t = 0; t <= 30; t += 5) x.fillText(t + '%', pad.l + iw * t / 30, H - pad.b + 14);
    x.fillText('Spot-coverage threshold', pad.l + iw / 2, H - 6);
    if (l1.curve) {
      x.strokeStyle = pc; x.lineWidth = 2.5; x.beginPath();
      l1.curve.forEach(function (p, i) { var X = pad.l + iw * p[0] / 30, Y = pad.t + ih - ih * p[1]; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.stroke(); x.lineWidth = 1;
    } else { x.fillStyle = mut; x.fillText('Press “Let the machine learn” to draw how accuracy changes with the threshold', pad.l + iw / 2, pad.t + ih / 2); }
    var X = pad.l + iw * l1.T / 30, Y = pad.t + ih - ih * acc(l1.data, rule);
    x.strokeStyle = ink; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(X, pad.t); x.lineTo(X, pad.t + ih); x.stroke(); x.setLineDash([]);
    x.fillStyle = pc; x.beginPath(); x.arc(X, Y, 6, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke(); x.lineWidth = 1;
  }
  $('#l1T').addEventListener('input', function () { l1.T = +this.value; $('#l1To').textContent = l1.T + '%'; drawL1(); });
  $('#l1G').addEventListener('input', function () { l1.G = +this.value; $('#l1Go').textContent = l1.G + '%'; drawL1(); });
  $('#l1UseG').addEventListener('change', function () { l1.useG = this.checked; $('#l1G').disabled = !this.checked; drawL1(); });
  var learning = false;
  $('#l1Learn').addEventListener('click', function () {
    if (learning) return; learning = true;
    var was = l1.useG; l1.useG = false; $('#l1UseG').checked = false; $('#l1G').disabled = true;
    l1.curve = []; var t = 0, best = [0, -1];
    (function step() {
      l1.T = t; l1.curve.push([t, acc(l1.data, rule)]);
      if (l1.curve[l1.curve.length - 1][1] > best[1]) best = [t, l1.curve[l1.curve.length - 1][1]];
      $('#l1T').value = t; $('#l1To').textContent = t + '%'; drawL1();
      t += 0.5;
      if (t <= 30) setTimeout(step, 28);
      else { l1.T = best[0]; $('#l1T').value = best[0]; $('#l1To').textContent = best[0] + '%'; drawL1(); learning = false; M.done('a-learn');
        $('#l1Msg').innerHTML = 'The computer tried 61 thresholds and kept the one with the fewest mistakes on these leaves: <b>' + best[0] + '%</b> (' + pct(best[1]) + ' correct). It found the rule from the data instead of being told it.' + (was ? ' (It searched with the spot rule only.)' : ''); }
    })();
  });
  $('#l1Farm2').addEventListener('click', function () {
    l1.farm = l1.farm === 'A' ? 'B' : 'A'; l1.data = l1.farm === 'A' ? farmA : farmB; l1.curve = null;
    this.textContent = l1.farm === 'A' ? 'Test on leaves from a new farm' : 'Back to the home farm';
    if (l1.farm === 'B') { M.done('a-farm'); $('#l1Msg').innerHTML = 'New farm, new leaves. Look at the golden-green healthy leaves: does your greenness rule still work? A rule (written by you or learned by the machine) is only as good as the examples it was built from.'; }
    else $('#l1Msg').textContent = '';
    drawL1();
  });

  /* ---------- Lab 2: train your own classifier ---------- */
  var lab = {}; // seed -> 'H' | 'S'
  var model = null, showTruth = false;
  var poolEl = $('#l2Pool');
  function drawPool() {
    poolEl.innerHTML = '';
    pool.forEach(function (L) {
      var a = lab[L.seed], cls = 'leaf' + (a === 'H' ? ' h' : a === 'S' ? ' s' : '');
      var name = a === 'H' ? 'Healthy' : a === 'S' ? 'Spotted' : '';
      var b = h('button', { class: cls, type: 'button', 'aria-label': 'Leaf ' + (pool.indexOf(L) + 1) + (name ? ', labeled ' + name : ', not used') + '. Click to change.' });
      b.appendChild(leafCanvas(L));
      var tag = name;
      if (showTruth) tag = (L.truth === 'S' ? 'Expert: S' : 'Expert: H') + (a && a !== L.truth ? ' ⚠' : '');
      if (tag) b.appendChild(h('span', { class: 'lb' }, tag));
      b.addEventListener('click', function () { lab[L.seed] = a == null ? 'H' : a === 'H' ? 'S' : undefined; if (lab[L.seed] === undefined) delete lab[L.seed]; drawPool(); });
      poolEl.appendChild(b);
    });
    ['H', 'S'].forEach(function (k) {
      var box = $('#b' + k + ' .mini'); box.innerHTML = '';
      var items = pool.filter(function (L) { return lab[L.seed] === k; });
      items.forEach(function (L) { box.appendChild(leafCanvas(L, 30)); });
      $('#b' + k + ' b span').textContent = items.length;
    });
  }
  function scale(L) { return [Math.min(L.spot, 0.3) / 0.1, (L.green - 0.38) / 0.22]; }
  function knn(train, L, k) {
    var p = scale(L);
    var ds = train.map(function (t) { var q = scale(t.L); return { d: Math.hypot(p[0] - q[0], p[1] - q[1]), y: t.y }; }).sort(function (a, b) { return a.d - b.d; });
    var top = ds.slice(0, k), s = top.filter(function (t) { return t.y === 'S'; }).length;
    return { y: s * 2 > top.length ? 'S' : 'H', conf: Math.max(s, top.length - s) / top.length };
  }
  function train() {
    var tr = pool.filter(function (L) { return lab[L.seed]; }).map(function (L) { return { L: L, y: lab[L.seed] }; });
    var nH = tr.filter(function (t) { return t.y === 'H'; }).length, nS = tr.length - nH;
    if (!nH || !nS) { $('#l2Msg').className = 'fb no'; $('#l2Msg').textContent = 'Add at least one example to each class first. Click a leaf once for Healthy, twice for Spotted.'; return; }
    var k = tr.length >= 6 ? 3 : 1;
    model = { tr: tr, k: k };
    var res = test.map(function (L) { var p = knn(tr, L, k); return { L: L, p: p.y, conf: p.conf }; });
    model.res = res;
    var ok = res.filter(function (r) { return r.p === r.L.truth; }).length, a = ok / res.length;
    var cm = { HH: 0, HS: 0, SH: 0, SS: 0 }; res.forEach(function (r) { cm[r.L.truth + r.p]++; });
    var gold = res.filter(function (r) { return r.L.kind === 'g'; }), gOk = gold.filter(function (r) { return r.p === 'H'; }).length;
    var bad = tr.filter(function (t) { return t.y !== t.L.truth; }).length;
    $('#l2Acc').textContent = pct(a); $('#l2Acc').parentNode.className = a >= 0.9 ? 'good' : a < 0.75 ? 'bad' : '';
    $('#l2N').textContent = nH + ' + ' + nS;
    $('#l2Gold').textContent = gOk + '/' + gold.length;
    $('#l2Cm').innerHTML = '<tr><th></th><th>Model: healthy</th><th>Model: spotted</th></tr><tr><th>Really healthy</th><td class="d">' + cm.HH + '</td><td class="x">' + cm.HS + '<br><small>false alarm</small></td></tr><tr><th>Really spotted</th><td class="x">' + cm.SH + '<br><small>missed</small></td><td class="d">' + cm.SS + '</td></tr>';
    var tips = [];
    if (nH + nS < 6) tips.push('Very few examples: the model copies whichever single example is closest.');
    if (Math.abs(nH - nS) > 4) tips.push('Your classes are unbalanced (' + nH + ' healthy vs ' + nS + ' spotted).');
    if (bad) tips.push(bad + ' of your training labels disagree with the plant expert. Wrong labels teach wrong lessons.');
    if (gOk < gold.length) tips.push('Golden-green healthy leaves were called spotted ' + (gold.length - gOk) + ' times. Did your Healthy examples include any golden-green leaves?');
    $('#l2Msg').className = 'fb ' + (a >= 0.9 ? 'ok' : 'no');
    $('#l2Msg').innerHTML = (a >= 0.9 ? 'Strong model. ' : 'The model needs better training data. ') + tips.join(' ');
    var tg = $('#l2Test'); tg.innerHTML = '';
    res.forEach(function (r) {
      var good = r.p === r.L.truth, d = h('div', { class: 'leaf ' + (good ? 'ok' : 'no'), title: 'Model: ' + (r.p === 'S' ? 'spotted' : 'healthy') + ' (' + Math.round(r.conf * 100) + '% of neighbours agree). Expert: ' + (r.L.truth === 'S' ? 'spotted' : 'healthy') });
      d.appendChild(leafCanvas(r.L)); d.appendChild(h('span', { class: 'lb' }, (r.p === 'S' ? 'Spotted' : 'Healthy') + ' ' + (good ? '✓' : '✗'))); tg.appendChild(d);
    });
    $('#l2Out').hidden = false;
    M.done('b-train'); if (nH >= 3 && nS >= 3 && a >= 0.9) M.done('b-90'); if (bad) M.done('b-noise');

    drawSpace();
    lastGold = gOk; lastAcc = a;
  }
  var lastGold = null, lastAcc = null;
  $('#l2Train').addEventListener('click', function () { var pa = lastAcc; train(); if (model && pa != null && lastAcc > pa) M.done('b-farm'); });
  $('#l2Truth').addEventListener('click', function () { showTruth = !showTruth; this.setAttribute('aria-pressed', showTruth); drawPool(); });
  function preset(name) {
    lab = {};
    var pick = function (kinds, n, y) { pool.filter(function (L) { return kinds.indexOf(L.kind) >= 0; }).slice(0, n).forEach(function (L) { lab[L.seed] = y; }); };
    if (name === 'one') { pick(['h'], 1, 'H'); pick(['s'], 1, 'S'); }
    if (name === 'farm') { pick(['h'], 6, 'H'); pick(['s'], 6, 'S'); }
    if (name === 'diverse') { pick(['h'], 5, 'H'); pick(['g'], 3, 'H'); pick(['s'], 5, 'S'); pick(['m'], 3, 'S'); }
    if (name === 'noisy') { pick(['h'], 5, 'H'); pick(['g'], 3, 'S'); pick(['s'], 5, 'S'); pick(['m'], 2, 'H'); }
    drawPool();
  }
  $$('[data-preset]').forEach(function (b) { b.addEventListener('click', function () { preset(b.dataset.preset); train(); }); });

  // feature space plot with the model's decision regions
  function drawSpace() {
    var cv = $('#l2Space'), f = M.fit(cv, 0.62, 230), x = f.x, w = f.w, H = f.h, pad = { l: 50, r: 14, t: 14, b: 40 };
    var iw = w - pad.l - pad.r, ih = H - pad.t - pad.b, mut = M.css('--muted'), line = M.css('--line'), ink = M.css('--ink');
    var X = function (s) { return pad.l + iw * s / 0.2; }, Y = function (g) { return pad.t + ih - ih * (g - 0.38) / 0.22; };
    if (model) {
      var n = 46, m = 30;
      for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) {
        var s = (i + 0.5) / n * 0.2, g = 0.38 + (j + 0.5) / m * 0.22, p = knn(model.tr, { spot: s, green: g }, model.k).y;
        x.fillStyle = p === 'S' ? 'rgba(184,100,30,.16)' : 'rgba(15,169,104,.14)';
        x.fillRect(pad.l + iw * i / n, pad.t + ih - ih * (j + 1) / m, iw / n + 0.6, ih / m + 0.6);
      }
    }
    x.strokeStyle = line; x.fillStyle = mut; x.font = '12px "Plus Jakarta Sans",sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'top';
    for (var t = 0; t <= 0.2001; t += 0.05) { x.beginPath(); x.moveTo(X(t), pad.t); x.lineTo(X(t), pad.t + ih); x.stroke(); x.fillText(Math.round(t * 100) + (t > 0.19 ? '%+' : '%'), X(t), pad.t + ih + 5); }
    x.fillText('Spot coverage (feature 1)', pad.l + iw / 2, H - 16);
    x.textAlign = 'right'; x.textBaseline = 'middle';
    for (var gg = 0.38; gg <= 0.6001; gg += 0.055) { x.beginPath(); x.moveTo(pad.l, Y(gg)); x.lineTo(pad.l + iw, Y(gg)); x.stroke(); x.fillText(Math.round(gg * 100) + '%', pad.l - 6, Y(gg)); }
    x.save(); x.translate(13, pad.t + ih / 2); x.rotate(-Math.PI / 2); x.textAlign = 'center'; x.fillText('Greenness (feature 2)', 0, 0); x.restore();
    function dot(L, fill, ring, r) { var px = X(Math.min(L.spot, 0.2)), py = Y(Math.max(0.38, Math.min(0.6, L.green))); x.beginPath(); x.arc(px, py, r, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } x.strokeStyle = ring; x.lineWidth = 2; x.stroke(); x.lineWidth = 1; }
    test.forEach(function (L) { dot(L, null, L.truth === 'S' ? BROWN : GREEN, 4.5); });
    if (model) model.tr.forEach(function (t) { dot(t.L, t.y === 'S' ? BROWN : GREEN, ink, 6.5); });
    x.fillStyle = ink; x.textAlign = 'left'; x.textBaseline = 'top'; x.font = '600 12px "Plus Jakarta Sans",sans-serif';
    x.fillText(model ? (w < 520 ? 'Filled = training · rings = test' : 'Filled = your training examples · rings = test leaves · shading = model’s answer') : 'Train a model to see its decision regions', pad.l + 8, pad.t + 6);
  }

  /* ---------- Lab 3: supervised vs unsupervised (k-means) ---------- */
  var pts = pool.concat(test);
  var km = { k: 2, cent: null, asg: null, it: 0, truth: false, conv: false };
  var KC = ['#7357FF', '#F08A00', '#0A9BE0', '#E5484D'];
  function kInit() {
    var r = M.rng(Date.now() & 0xffff); km.cent = []; km.it = 0; km.conv = false; km.asg = pts.map(function () { return -1; });
    for (var i = 0; i < km.k; i++) { var L = pts[Math.floor(r() * pts.length)]; km.cent.push(scale(L)); }
    $('#l3Msg').textContent = 'Random starting centers placed. Press Step to assign each leaf to its nearest center.';
    drawK();
  }
  function kStep() {
    if (!km.cent) kInit();
    var changed = 0;
    pts.forEach(function (L, i) {
      var p = scale(L), best = 0, bd = 1e9;
      km.cent.forEach(function (c, j) { var d = Math.hypot(p[0] - c[0], p[1] - c[1]); if (d < bd) { bd = d; best = j; } });
      if (km.asg[i] !== best) changed++; km.asg[i] = best;
    });
    km.cent = km.cent.map(function (c, j) {
      var mem = pts.filter(function (_, i) { return km.asg[i] === j; }); if (!mem.length) return c;
      var s = [0, 0]; mem.forEach(function (L) { var p = scale(L); s[0] += p[0]; s[1] += p[1]; }); return [s[0] / mem.length, s[1] / mem.length];
    });
    km.it++;
    if (!changed) { km.conv = true; $('#l3Msg').innerHTML = 'No leaf changed group in round ' + km.it + ', so k-means has <b>converged</b>. It found ' + km.k + ' groups without ever seeing a label. Now press “Compare with real labels”.'; M.done('c-conv'); }
    else $('#l3Msg').textContent = 'Round ' + km.it + ': ' + changed + ' leaves changed group, and each center moved to the middle of its group.';
    drawK();
  }
  function drawK() {
    var cv = $('#l3Cv'), f = M.fit(cv, 0.55, 230), x = f.x, w = f.w, H = f.h, pad = { l: 50, r: 14, t: 14, b: 40 };
    var iw = w - pad.l - pad.r, ih = H - pad.t - pad.b, mut = M.css('--muted'), line = M.css('--line'), ink = M.css('--ink');
    var PX = function (p) { return pad.l + iw * Math.min(1, p[0] / 3); }, PY = function (p) { return pad.t + ih - ih * Math.max(0, Math.min(1, p[1])); };
    x.strokeStyle = line; x.strokeRect(pad.l, pad.t, iw, ih);
    x.fillStyle = mut; x.font = '12px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'center'; x.fillText('Spot coverage →', pad.l + iw / 2, H - 14);
    x.save(); x.translate(16, pad.t + ih / 2); x.rotate(-Math.PI / 2); x.fillText('Greenness →', 0, 0); x.restore();
    pts.forEach(function (L, i) {
      var p = scale(L), px = PX(p), py = PY(p), a = km.asg ? km.asg[i] : -1;
      x.beginPath();
      if (km.truth && L.truth === 'S') { x.rect(px - 5, py - 5, 10, 10); } else x.arc(px, py, 5.5, 0, 7);
      x.fillStyle = a >= 0 ? KC[a] : mut; x.globalAlpha = 0.85; x.fill(); x.globalAlpha = 1;
      if (km.truth) { x.strokeStyle = L.truth === 'S' ? BROWN : GREEN; x.lineWidth = 2; x.stroke(); x.lineWidth = 1; }
    });
    if (km.cent) km.cent.forEach(function (c, j) {
      var px = PX(c), py = PY(c); x.strokeStyle = ink; x.lineWidth = 3; x.beginPath(); x.moveTo(px - 9, py - 9); x.lineTo(px + 9, py + 9); x.moveTo(px + 9, py - 9); x.lineTo(px - 9, py + 9); x.stroke();
      x.strokeStyle = KC[j]; x.lineWidth = 1.5; x.stroke(); x.lineWidth = 1;
    });
    x.textAlign = 'left'; x.fillStyle = ink; x.font = '600 12px "Plus Jakarta Sans",sans-serif';
    x.fillText(km.truth ? 'Squares = really spotted, circles = really healthy (colour = k-means group)' : 'Colour = group found by k-means · ✕ = group centers', pad.l + 8, pad.t + 16);
  }
  $('#l3Step').addEventListener('click', kStep);
  $('#l3Run').addEventListener('click', function () { if (!km.cent) kInit(); var n = 0; (function go() { if (km.conv || n++ > 30) return; kStep(); setTimeout(go, 380); })(); });
  $('#l3New').addEventListener('click', kInit);
  $$('#l3K button').forEach(function (b) { b.addEventListener('click', function () { $$('#l3K button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); km.k = +b.dataset.k; kInit(); }); });
  $('#l3Truth').addEventListener('click', function () {
    km.truth = !km.truth; this.setAttribute('aria-pressed', km.truth);
    if (km.truth && km.asg && km.asg[0] >= 0) {
      var pur = 0; for (var j = 0; j < km.k; j++) { var mem = pts.filter(function (_, i) { return km.asg[i] === j; }), s = mem.filter(function (L) { return L.truth === 'S'; }).length; pur += Math.max(s, mem.length - s); }
      $('#l3Msg').innerHTML = 'If each group is named after its most common real label, <b>' + pct(pur / pts.length) + '</b> of leaves land in the right group. k-means grouped leaves by how they look, but it cannot know which group means “sick”: a person still has to name the groups.';
      M.done('c-cmp');
    }
    drawK();
  });

  M.onDraw(function () { drawCurve(); drawSpace(); drawK(); });
  M.missions($('#mis1'), [['a-rule', 'Write a rule that is right on at least 90% of the home-farm leaves.'], ['a-learn', 'Let the machine search for the best threshold.'], ['a-farm', 'Test the rule on leaves from a new farm.']]);
  M.missions($('#mis2'), [['b-train', 'Train a model and test it on leaves it has never seen.'], ['b-90', 'Reach 90% test accuracy with at least 3 examples in each class.'], ['b-noise', 'Train with at least one wrong label and see what happens.'], ['b-farm', 'Raise test accuracy by changing only the training data, then press Train again.']]);
  M.missions($('#mis3'), [['c-conv', 'Run k-means until no leaf changes group.'], ['c-cmp', 'Compare the k-means groups with the real labels.']]);
  drawL1(); drawPool(); drawSpace(); kInit();
  // one research trial: random training set from the pool, test on the 24 test leaves
  function trial(o) {
    var r = Math.random, pickFrom = function (kinds, n) { var a = shuffle(pool.filter(function (L) { return kinds.indexOf(L.kind) >= 0; }).slice(), (r() * 1e9) | 0); return a.slice(0, n); };
    var mixed = o.variety === 'mixed', n = o.n;
    var H = pickFrom(mixed ? ['h', 'g'] : ['h'], n), S = pickFrom(mixed ? ['s', 'm'] : ['s'], n);
    var tr = H.map(function (L) { return { L: L, y: 'H' }; }).concat(S.map(function (L) { return { L: L, y: 'S' }; }));
    var flips = Math.round(tr.length * o.noise / 100), idx = shuffle(tr.map(function (_, i) { return i; }), (r() * 1e9) | 0).slice(0, flips);
    idx.forEach(function (i) { tr[i].y = tr[i].y === 'H' ? 'S' : 'H'; });
    var k = o.k || 1, ok = 0, fa = 0, miss = 0;
    test.forEach(function (L) { var p = knn(tr, L, k).y; if (p === L.truth) ok++; else if (p === 'S') fa++; else miss++; });
    return { acc: 100 * ok / test.length, fa: fa, miss: miss };
  }
  window.AI1 = { pool: pool, test: test, farmA: farmA, farmB: farmB, trial: trial, leafCanvas: leafCanvas };
})();
