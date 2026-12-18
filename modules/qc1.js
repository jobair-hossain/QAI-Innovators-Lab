/* Quantum Module 1: From Bits to Qubits and Superposition. Exact one-qubit state-vector simulation. */
(function () {
  'use strict';
  var $ = M.$, $$ = M.$$, h = M.h;
  var C0 = '#0A9BE0', C1 = '#F08A00';
  var rand = Math.random;
  var r2 = Math.SQRT1_2;
  var fmt = function (v, d) { return (Math.round(v * Math.pow(10, d || 3)) / Math.pow(10, d || 3)).toFixed(d || 3); };
  var pct = function (v) { return Math.round(v * 1000) / 10 + '%'; };

  /* ---------- complex helpers: state = [a.re, a.im, b.re, b.im] ---------- */
  function mul(g, s) {
    var o = [0, 0, 0, 0];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) {
      var gr = g[r][c][0], gi = g[r][c][1], sr = s[c * 2], si = s[c * 2 + 1];
      o[r * 2] += gr * sr - gi * si; o[r * 2 + 1] += gr * si + gi * sr;
    }
    return o;
  }
  var G = {
    X: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]],
    H: [[[r2, 0], [r2, 0]], [[r2, 0], [-r2, 0]]],
    Z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]],
    S: [[[1, 0], [0, 0]], [[0, 0], [0, 1]]]
  };
  function probs(s) { var p0 = s[0] * s[0] + s[1] * s[1]; return [p0, 1 - p0]; }
  function toBloch(s) {
    // global phase removed so that amplitude of |0> is real
    var a = Math.hypot(s[0], s[1]), b = Math.hypot(s[2], s[3]);
    var th = 2 * Math.atan2(b, a);
    var ph = b < 1e-9 || a < 1e-9 ? 0 : Math.atan2(s[3], s[2]) - Math.atan2(s[1], s[0]);
    return [th, ph];
  }
  function stateStr(s) {
    var ph0 = Math.atan2(s[1], s[0]), c = Math.cos(-ph0), sn = Math.sin(-ph0);
    var a = [s[0] * c - s[1] * sn, s[0] * sn + s[1] * c], b = [s[2] * c - s[3] * sn, s[2] * sn + s[3] * c];
    function cs(z) {
      var re = Math.abs(z[0]) < 5e-4 ? 0 : z[0], im = Math.abs(z[1]) < 5e-4 ? 0 : z[1];
      if (!im) return (re < 0 ? '−' : '') + fmt(Math.abs(re)); if (!re) return (im < 0 ? '−' : '') + fmt(Math.abs(im)) + 'i';
      return '(' + fmt(re) + (im < 0 ? ' − ' : ' + ') + fmt(Math.abs(im)) + 'i)';
    }
    var A = cs(a), B = cs(b);
    return A + '|0⟩ ' + (B.charAt(0) === '−' ? '− ' + B.slice(1) : '+ ' + B) + '|1⟩';
  }

  /* ---------- Bloch sphere drawing ---------- */
  function bloch(x, cx, cy, R, th, ph, view, opt) {
    opt = opt || {};
    var ink = M.css('--ink'), mut = M.css('--muted'), line = M.css('--line'), pc = M.css('--quantum');
    var cyw = Math.cos(view.yaw), syw = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    function P(p) { var x1 = p[0] * cyw - p[1] * syw, y1 = p[0] * syw + p[1] * cyw, z1 = p[2]; return [cx + R * x1, cy - R * (y1 * sp + z1 * cp), y1 * cp - z1 * sp]; }
    var g = x.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    g.addColorStop(0, 'rgba(120,200,255,.20)'); g.addColorStop(1, 'rgba(10,155,224,.05)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
    x.strokeStyle = mut; x.lineWidth = 1.2; x.stroke();
    function ring(f) {
      var pts = []; for (var i = 0; i <= 72; i++) pts.push(P(f(i / 72 * Math.PI * 2)));
      for (var k = 0; k < 72; k++) { var a = pts[k], b = pts[k + 1]; x.setLineDash(a[2] > 0 ? [3, 4] : []); x.globalAlpha = a[2] > 0 ? 0.45 : 0.9; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
      x.setLineDash([]); x.globalAlpha = 1;
    }
    x.strokeStyle = mut; x.lineWidth = 1;
    ring(function (t) { return [Math.cos(t), Math.sin(t), 0]; });
    ring(function (t) { return [Math.sin(t), 0, Math.cos(t)]; });
    var axes = [[[0, 0, 1.18], '|0⟩'], [[0, 0, -1.18], '|1⟩'], [[1.2, 0, 0], '|+⟩'], [[0, 1.2, 0], '|+i⟩']];
    x.font = '600 13px "Space Grotesk",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    axes.forEach(function (a, i) {
      var o = P([0, 0, 0]), e = P(a[0].map(function (v) { return v / 1.18; }));
      x.strokeStyle = line; x.beginPath(); x.moveTo(o[0], o[1]); x.lineTo(e[0], e[1]); x.stroke();
      if (i < 2 || !opt.small) { var l = P(a[0]); x.fillStyle = i === 0 ? C0 : i === 1 ? C1 : mut; x.fillText(a[1], l[0], l[1]); }
    });
    var v = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
    var o = P([0, 0, 0]), tip = P(v), foot = P([0, 0, v[2]]);
    if (!opt.small) { x.strokeStyle = mut; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(tip[0], tip[1]); x.lineTo(foot[0], foot[1]); x.stroke(); x.setLineDash([]); }
    x.strokeStyle = pc; x.fillStyle = pc; x.lineWidth = opt.small ? 2.5 : 3.5;
    x.beginPath(); x.moveTo(o[0], o[1]); x.lineTo(tip[0], tip[1]); x.stroke(); x.lineWidth = 1;
    x.beginPath(); x.arc(tip[0], tip[1], opt.small ? 4 : 7, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke(); x.lineWidth = 1;
  }
  function draggable(cv, view, redraw) {
    var d = null;
    cv.addEventListener('pointerdown', function (e) { d = [e.clientX, e.clientY, view.yaw, view.pitch]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) { if (!d) return; view.yaw = d[2] + (e.clientX - d[0]) * 0.01; view.pitch = Math.max(-0.2, Math.min(1.3, d[3] + (e.clientY - d[1]) * 0.01)); redraw(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { d = null; }); });
  }
  function hist(cv, counts, exp, label) {
    var f = M.fit(cv, 0.6, 200), n = counts[0] + counts[1] || 1;
    M.bars(f.x, f.w, f.h, [{ label: '0', v: counts[0] / n, c: C0, e: exp ? exp[0] : null }, { label: '1', v: counts[1] / n, c: C1, e: exp ? exp[1] : null }], { showZero: counts[0] + counts[1] > 0 });
    if (label) { f.x.fillStyle = M.css('--muted'); f.x.textAlign = 'right'; f.x.font = '12px "Plus Jakarta Sans",sans-serif'; f.x.fillText(label, f.w - 12, 10); }
  }

  /* ---------- Lab 1: coins and probability ---------- */
  var coin = { p: 0.5, c: [0, 0], spin: 0, face: null, anim: false };
  function drawCoin() {
    var cv = $('#c1Coin'), f = M.fit(cv, 1, 150), x = f.x, w = f.w, H = f.h, R = Math.min(w, H) * 0.36;
    var sx = Math.abs(Math.cos(coin.spin)), face = coin.anim ? (Math.cos(coin.spin) > 0 ? 'H' : 'T') : (coin.face || 'H');
    x.save(); x.translate(w / 2, H / 2); x.scale(Math.max(0.06, sx), 1);
    x.fillStyle = face === 'H' ? '#F2C14E' : '#D9A23A'; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill();
    x.strokeStyle = '#A8731C'; x.lineWidth = 4; x.stroke();
    x.fillStyle = '#7A4F0E'; x.font = '700 ' + Math.round(R * 0.8) + 'px "Space Grotesk",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(face, 0, 4); x.restore();
    x.fillStyle = M.css('--muted'); x.font = '13px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'center';
    x.fillText(coin.anim ? 'Spinning… heads AND tails?' : coin.face ? (coin.face === 'H' ? 'Landed: heads = 0' : 'Landed: tails = 1') : 'H = heads = 0 · T = tails = 1', w / 2, H - 10);
  }
  function drawCoinHist() {
    var cv = $('#c1Hist'), f = M.fit(cv, 0.6, 200), n = coin.c[0] + coin.c[1] || 1;
    M.bars(f.x, f.w, f.h, [{ label: 'Heads (0)', v: coin.c[0] / n, c: C0, e: coin.p }, { label: 'Tails (1)', v: coin.c[1] / n, c: C1, e: 1 - coin.p }], {});
    $('#c1N').textContent = coin.c[0] + coin.c[1];
    $('#c1Gap').textContent = coin.c[0] + coin.c[1] ? Math.round(Math.abs(coin.c[0] / n - coin.p) * 1000) / 10 + ' pts' : '–';
  }
  function flip(n) {
    if (coin.anim) return;
    if (n === 1) {
      coin.anim = true; var t0 = performance.now(), res = rand() < coin.p ? 'H' : 'T';
      (function a(t) { var k = (t - t0) / 900; coin.spin = k * 22; drawCoin(); if (k < 1) requestAnimationFrame(a); else { coin.anim = false; coin.face = res; coin.c[res === 'H' ? 0 : 1]++; drawCoin(); drawCoinHist(); chk(); } })(t0);
      return;
    }
    for (var i = 0; i < n; i++) coin.c[rand() < coin.p ? 0 : 1]++;
    coin.face = null; drawCoin(); drawCoinHist(); chk();
  }
  function chk() { if (coin.c[0] + coin.c[1] >= 1000) M.done('c-1000'); if (coin.c[0] + coin.c[1] >= 1000 && coin.p !== 0.5) M.done('c-bias'); }
  $$('[data-flip]').forEach(function (b) { b.addEventListener('click', function () { flip(+b.dataset.flip); }); });
  $('#c1Reset').addEventListener('click', function () { coin.c = [0, 0]; coin.face = null; drawCoin(); drawCoinHist(); });
  $('#c1P').addEventListener('input', function () { coin.p = +this.value / 100; $('#c1Po').textContent = this.value + '%'; coin.c = [0, 0]; drawCoinHist(); });

  /* ---------- Lab 2: qubit explorer ---------- */
  var q = { th: 60, ph: 0, view: { yaw: -0.55, pitch: 0.38 }, c: [0, 0], col: null, pred: null };
  function qState() { var t = q.th * Math.PI / 180, p = q.ph * Math.PI / 180; return [Math.cos(t / 2), 0, Math.sin(t / 2) * Math.cos(p), Math.sin(t / 2) * Math.sin(p)]; }
  function drawQ() {
    var cv = $('#q2Cv'), f = M.fit(cv, 0.86, 260), R = Math.min(f.w, f.h) * 0.36;
    var th = q.col != null ? q.col : q.th * Math.PI / 180, ph = q.ph * Math.PI / 180;
    bloch(f.x, f.w / 2, f.h / 2 + 4, R, th, ph, q.view);
    f.x.fillStyle = M.css('--muted'); f.x.font = '12px "Plus Jakarta Sans",sans-serif'; f.x.textAlign = 'left'; f.x.fillText('Drag to rotate the sphere', 10, 16);
    var s = qState(), p = probs(s);
    $('#q2Psi').textContent = '|ψ⟩ = ' + stateStr(s);
    $('#q2P0').textContent = pct(p[0]); $('#q2P1').textContent = pct(p[1]);
    $('#q2Bar0').style.width = p[0] * 100 + '%'; $('#q2Bar1').style.width = p[1] * 100 + '%';
    if (Math.abs(p[0] - 0.75) < 0.006) M.done('q-75');
    if (Math.abs(q.th - 90) < 0.6 && Math.abs(Math.cos(ph)) < 0.05) M.done('q-phase');
    hist($('#q2Hist'), q.c, q.c[0] + q.c[1] ? p : null, q.c[0] + q.c[1] ? (q.c[0] + q.c[1]) + ' shots' : '');
  }
  function newState() { q.c = [0, 0]; q.col = null; $('#q2Msg').textContent = ''; $('#q2Col').hidden = true; drawQ(); }
  $('#q2T').addEventListener('input', function () { q.th = +this.value; $('#q2To').textContent = q.th + '°'; newState(); });
  $('#q2F').addEventListener('input', function () { q.ph = +this.value; $('#q2Fo').textContent = q.ph + '°'; newState(); });
  function setTP(t, p) { q.th = t; q.ph = p; $('#q2T').value = t; $('#q2F').value = p; $('#q2To').textContent = t + '°'; $('#q2Fo').textContent = p + '°'; newState(); }
  $$('[data-st]').forEach(function (b) { b.addEventListener('click', function () { var v = b.dataset.st.split(','); setTP(+v[0], +v[1]); }); });
  draggable($('#q2Cv'), q.view, drawQ);
  $('#q2Pred').addEventListener('input', function () { q.pred = this.value === '' ? null : +this.value; });
  function measure(n) {
    var p0 = probs(qState())[0];
    if (n === 1) {
      var r = rand() < p0 ? 0 : 1, from = q.col != null ? q.col : q.th * Math.PI / 180, to = r ? Math.PI : 0, t0 = performance.now();
      q.c[r]++;
      (function a(t) { var k = Math.min(1, (t - t0) / 450); q.col = from + (to - from) * (1 - Math.pow(1 - k, 3)); drawQ(); if (k < 1) requestAnimationFrame(a); })(t0);
      $('#q2Msg').innerHTML = 'Result: <b>' + r + '</b>. The state <b>collapsed</b> to |' + r + '⟩. Measure it again right away and you will get ' + r + ' every time. Press “Prepare again” to get a fresh copy of your state.';
      $('#q2Col').hidden = false; M.done('q-collapse'); return;
    }
    q.col = null; $('#q2Col').hidden = true;
    for (var i = 0; i < n; i++) q.c[rand() < p0 ? 0 : 1]++;
    var tot = q.c[0] + q.c[1], obs = q.c[0] / tot;
    var m = tot + ' fresh copies measured: ' + q.c[0] + ' zeros (' + pct(obs) + ') and ' + q.c[1] + ' ones. The Born rule predicts ' + pct(p0) + ' zeros.';
    if (q.pred != null) { var gap = Math.abs(q.pred - p0 * 100); m += ' Your prediction was ' + q.pred + '%, off by ' + Math.round(gap * 10) / 10 + ' points.'; if (gap <= 5 && tot >= 100 && q.th > 0 && q.th < 180) M.done('q-pred'); }
    $('#q2Msg').textContent = m; drawQ();
  }
  $$('[data-shots]').forEach(function (b) { b.addEventListener('click', function () { measure(+b.dataset.shots); }); });
  $('#q2Col').addEventListener('click', function () { q.col = null; this.hidden = true; $('#q2Msg').textContent = 'A fresh copy of the state has been prepared.'; drawQ(); });

  /* ---------- Lab 3: circuit puzzles ---------- */
  var circ = [], cview = { yaw: -0.55, pitch: 0.38 }, cc = [0, 0], puz = 0;
  var PUZ = [
    ['Flip it', 'Make the qubit give 1 every time.', function (s) { return probs(s)[1] > 0.999; }, 'X is the quantum NOT gate: it swaps |0⟩ and |1⟩.'],
    ['Fair coin', 'Make a perfect 50/50 qubit.', function (s) { return Math.abs(probs(s)[0] - 0.5) < 0.001; }, 'The Hadamard gate H turns |0⟩ into the equal superposition |+⟩.'],
    ['Undo the coin', 'Use H as your first gate, add more gates, and still get 0 every time.', function (s) { return circ[0] === 'H' && circ.length >= 2 && probs(s)[0] > 0.999; }, 'H then H gives back |0⟩. The two paths to |1⟩ cancel out: this is <b>interference</b>, and a coin cannot do it. You will explore it in Module 3.'],
    ['NOT without X', 'Get 1 every time without using any X gate.', function (s) { return circ.indexOf('X') < 0 && probs(s)[1] > 0.999; }, 'H, Z, H acts exactly like X. Z flips the sign of the |1⟩ part, and the second H turns that sign into a different result.'],
    ['Same odds, different state', 'Make a 50/50 qubit whose state is |−⟩ (the arrow points away from |+⟩).', function (s) { var b = toBloch(s); return Math.abs(b[0] - Math.PI / 2) < 0.01 && Math.abs(Math.cos(b[1]) + 1) < 0.01; }, '|+⟩ and |−⟩ give the same 50/50 counts but they are different states. Add one more H: |+⟩ gives 0, |−⟩ gives 1.']
  ];
  function cState() { var s = [1, 0, 0, 0]; circ.forEach(function (g) { s = mul(G[g], s); }); return s; }
  function drawCirc() {
    var wire = $('#q3Wire'); wire.innerHTML = '';
    wire.appendChild(h('span', { class: 'qin' }, '|0⟩'));
    circ.forEach(function (g, i) {
      var b = h('button', { class: 'qg g' + g, type: 'button', 'aria-label': 'Gate ' + g + ' at step ' + (i + 1) + '. Click to remove.' }, g);
      b.addEventListener('click', function () { circ.splice(i, 1); cc = [0, 0]; drawCirc(); }); wire.appendChild(b);
    });
    if (circ.length < 8) wire.appendChild(h('span', { class: 'qslot', 'aria-hidden': 'true' }, '+'));
    wire.appendChild(h('span', { class: 'qmeter', title: 'Measurement' }, '<svg viewBox="0 0 32 24" width="34" height="26" aria-hidden="true"><path d="M5 19a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 19l7-10" stroke="currentColor" stroke-width="2"/></svg>'));
    var s = cState(), p = probs(s), b = toBloch(s);
    $('#q3Psi').textContent = '|ψ⟩ = ' + stateStr(s);
    $('#q3Seq').textContent = circ.length ? circ.join(' → ') : '(no gates yet)';
    var f = M.fit($('#q3Cv'), 0.9, 220); bloch(f.x, f.w / 2, f.h / 2 + 2, Math.min(f.w, f.h) * 0.36, b[0], b[1], cview, {});
    hist($('#q3Hist'), cc.reduce(function (a, v) { return a + v; }, 0) ? cc : [p[0] * 1000, p[1] * 1000], p, cc[0] + cc[1] ? (cc[0] + cc[1]) + ' shots' : 'Predicted');
  }
  function drawPuz() {
    var P = PUZ[puz];
    $('#q3Title').textContent = 'Puzzle ' + (puz + 1) + ' of ' + PUZ.length + ': ' + P[0];
    $('#q3Goal').textContent = P[1];
    $('#q3Fb').className = 'fb'; $('#q3Fb').textContent = '';
    $$('#q3Dots button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === puz); b.classList.toggle('on', !!M.store.get('puz' + i, 0)); });
  }
  $$('[data-gate]').forEach(function (b) { b.addEventListener('click', function () { if (circ.length >= 8) return M.toast('Up to 8 gates. Click a gate on the wire to remove it.'); circ.push(b.dataset.gate); cc = [0, 0]; drawCirc(); }); });
  $('#q3Clear').addEventListener('click', function () { circ = []; cc = [0, 0]; drawCirc(); });
  $('#q3Run').addEventListener('click', function () { var p0 = probs(cState())[0]; cc = [0, 0]; for (var i = 0; i < 1024; i++) cc[rand() < p0 ? 0 : 1]++; drawCirc(); });
  $('#q3Check').addEventListener('click', function () {
    var P = PUZ[puz], ok = P[2](cState());
    $('#q3Fb').className = 'fb ' + (ok ? 'ok' : 'no');
    $('#q3Fb').innerHTML = ok ? 'Solved! ' + P[3] : 'Not yet. Look at the probabilities and the arrow, then try a different gate sequence.';
    if (ok) { M.store.set('puz' + puz, 1); M.done('p' + puz); drawPuz(); $('#q3Fb').className = 'fb ok'; $('#q3Fb').innerHTML = 'Solved! ' + P[3]; }
  });
  $$('#q3Dots button').forEach(function (b, i) { b.addEventListener('click', function () { puz = i; drawPuz(); }); });
  draggable($('#q3Cv'), cview, drawCirc);

  /* ---------- Lab 4: superposition is not just a hidden coin ---------- */
  var box = { A: [0, 0], B: [0, 0], hA: false, hB: false };
  function runBox(k, n) {
    var useH = $('#q4H' + k).checked;
    if (useH !== box['h' + k]) { box[k] = [0, 0]; box['h' + k] = useH; }
    for (var i = 0; i < n; i++) {
      var out;
      if (k === 'A') { var bit = rand() < 0.5 ? 0 : 1; out = useH ? (rand() < 0.5 ? 0 : 1) : bit; } // H on |0> or |1> gives 50/50 either way
      else { out = useH ? 0 : (rand() < 0.5 ? 0 : 1); } // H|+> = |0>
      box[k][out]++;
    }
    M.store.set('box' + k + (useH ? 'H' : ''), 1);
    if (['boxA', 'boxAH', 'boxB', 'boxBH'].every(function (t) { return M.store.get(t, 0); })) M.done('box');
    drawBox();
  }
  function drawBox() {
    ['A', 'B'].forEach(function (k) { hist($('#q4' + k), box[k], null, (box[k][0] + box[k][1]) ? (box[k][0] + box[k][1]) + ' shots' + (box['h' + k] ? ' · H first' : '') : ''); });
  }
  $$('[data-box]').forEach(function (b) { b.addEventListener('click', function () { runBox(b.dataset.box, 100); }); });
  ['A', 'B'].forEach(function (k) { $('#q4H' + k).addEventListener('change', function () { box[k] = [0, 0]; box['h' + k] = this.checked; drawBox(); }); });

  M.onDraw(function () { drawCoin(); drawCoinHist(); drawQ(); drawCirc(); drawBox(); });
  M.missions($('#mis1'), [['c-1000', 'Flip the coin at least 1,000 times and compare with the expected line.'], ['c-bias', 'Try an unfair coin and flip it 1,000 times.']]);
  M.missions($('#mis2'), [['q-collapse', 'Measure one shot and watch the state collapse.'], ['q-75', 'Make a qubit that gives 0 with 75% probability.'], ['q-pred', 'Predict P(0) for a superposition, then get within 5 points over at least 100 shots.'], ['q-phase', 'Make a 50/50 state whose arrow points away from |+⟩ (change φ).']]);
  M.missions($('#mis3'), PUZ.map(function (P, i) { return ['p' + i, 'Puzzle ' + (i + 1) + ': ' + P[0]]; }));
  M.missions($('#mis4'), [['box', 'Run both boxes with and without the extra H gate.']]);
  drawCoin(); drawCoinHist(); drawQ(); drawPuz(); drawCirc(); drawBox();

  /* ---------- Station 5: the quantum raffle machine ---------- */
  var raf = { n: 4, draws: [], bias: 0 };
  function drawOne() {
    var bits = [], p1 = 0.5 + raf.bias / 100; // bias tilts the first qubit only ("rigging")
    for (var i = 0; i < raf.n; i++) bits.push(rand() < (i === 0 ? p1 : 0.5) ? 1 : 0);
    var v = 0; bits.forEach(function (b) { v = v * 2 + b; }); raf.draws.push(v + 1); return bits;
  }
  function drawRaf(bits) {
    var N = 1 << raf.n;
    $('#r5Range').textContent = '1 to ' + N;
    var row = $('#r5Bits'); row.innerHTML = '';
    for (var i = 0; i < raf.n; i++) row.appendChild(h('span', { class: 'qb' + (bits ? ' b' + bits[i] : '') }, '<small>q' + i + '</small>' + (bits ? bits[i] : '?')));
    $('#r5Big').textContent = raf.draws.length ? raf.draws[raf.draws.length - 1] : '–';
    var cnt = new Array(N).fill(0); raf.draws.forEach(function (d) { if (d <= N) cnt[d - 1]++; });
    var f = M.fit($('#r5Cv'), 0.42, 180), x = f.x, w = f.w, H = f.h, pad = { l: 34, r: 10, t: 12, b: 26 }, iw = w - pad.l - pad.r, ih = H - pad.t - pad.b;
    var mx = Math.max(1, Math.max.apply(null, cnt)), exp = raf.draws.length / N;
    x.fillStyle = M.css('--muted'); x.font = '11px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'right'; x.textBaseline = 'middle';
    x.fillText(mx, pad.l - 5, pad.t); x.fillText(0, pad.l - 5, pad.t + ih);
    cnt.forEach(function (c, i) { var bw = iw / N, bh = ih * c / mx; x.fillStyle = i < N / 2 ? C0 : C1; x.fillRect(pad.l + i * bw + bw * 0.12, pad.t + ih - bh, bw * 0.76, bh); });
    if (raf.draws.length) { var ey = pad.t + ih - ih * exp / mx; x.strokeStyle = M.css('--ink'); x.setLineDash([5, 4]); x.beginPath(); x.moveTo(pad.l, ey); x.lineTo(pad.l + iw, ey); x.stroke(); x.setLineDash([]); }
    x.textAlign = 'center'; x.textBaseline = 'top'; x.fillStyle = M.css('--muted');
    x.fillText('1', pad.l + iw / N / 2, pad.t + ih + 6); x.fillText(String(N), pad.l + iw - iw / N / 2, pad.t + ih + 6); x.fillText('Ticket number', pad.l + iw / 2, pad.t + ih + 6);
    var lo = cnt.filter(function (c, i) { return i < N / 2; }).reduce(function (a, b) { return a + b; }, 0), n = raf.draws.length;
    $('#r5Stats').innerHTML = n ? '<b>' + n + '</b> draws · expected about <b>' + (Math.round(exp * 10) / 10) + '</b> per ticket · tickets 1–' + (N / 2) + ' won <b>' + Math.round(100 * lo / n) + '%</b> of draws (fair: 50%)' : 'No draws yet.';
    if (n >= 100) M.done('raffle');
    if (n >= 200 && raf.bias !== 0) M.done('rigged');
  }
  $('#r5N').addEventListener('input', function () { raf.n = +this.value; $('#r5No').textContent = this.value + ' qubits'; raf.draws = []; drawRaf(); });
  $('#r5Bias').addEventListener('input', function () { raf.bias = +this.value; $('#r5Bo').textContent = (raf.bias > 0 ? '+' : '') + raf.bias + ' pts'; raf.draws = []; drawRaf(); });
  $('#r5Draw').addEventListener('click', function () {
    var b = drawOne(), row = $('#r5Bits'); drawRaf(null); var k = 0;
    (function flip() { var sp = row.children[k]; if (!sp) { drawRaf(b); return; } sp.className = 'qb b' + b[k]; sp.innerHTML = '<small>q' + k + '</small>' + b[k]; k++; setTimeout(flip, 120); })();
    $('#r5Big').textContent = '…';
  });
  $('#r5Draw100').addEventListener('click', function () { var b; for (var i = 0; i < 100; i++) b = drawOne(); drawRaf(b); });
  $('#r5Reset').addEventListener('click', function () { raf.draws = []; drawRaf(); });
  M.onDraw(function () { drawRaf(); });
  M.missions($('#mis5'), [['raffle', 'Make at least 100 raffle draws and check the histogram.'], ['rigged', 'Try to rig the machine and make 200 draws. Can you see the cheating?']]);
  drawRaf();

  /* ---------- research trials for the Post-Lab bench ---------- */
  function ideal(o) { return o.circuit === 'hh' ? 1 : o.circuit === 'ry' ? Math.pow(Math.cos(o.theta * Math.PI / 360), 2) : 0.5; }
  function trial(o) {
    var p = ideal(o), q = o.noise / 100, pn = (1 - q) * p + q * 0.5, z = 0;
    for (var i = 0; i < o.shots; i++) if (rand() < pn) z++;
    var m = z / o.shots;
    return { p0: 100 * m, gap: 100 * Math.abs(m - p) };
  }
  window.QC1 = { trial: trial, theory: function (o, metric) { if (metric !== 'p0') return null; var q = o.noise / 100; return 100 * ((1 - q) * ideal(o) + q * 0.5); } };
})();
