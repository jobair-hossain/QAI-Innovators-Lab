/* Future Innovators Lab: shared behavior. No tracking, no external calls. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LAB_EMAIL = 'mhossainfaruk@uca.edu';
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /* ---------- theme ---------- */
  const themeBtn = $('#themeBtn');
  if (themeBtn) {
    const sync = () => themeBtn.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark');
    sync();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('fil-theme', next); } catch (e) {}
      sync();
      document.dispatchEvent(new Event('themechange'));
    });
  }

  /* ---------- navigation ---------- */
  const nav = $('#nav'), burger = $('#burger');
  if (burger && nav) burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  const closeMenus = except => $$('.menu-btn').forEach(b => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls'))?.classList.remove('open'); } });
  $$('.menu-btn').forEach(b => {
    const menu = $('#' + b.getAttribute('aria-controls'));
    b.addEventListener('click', e => {
      e.stopPropagation();
      const open = b.getAttribute('aria-expanded') !== 'true';
      closeMenus(b);
      b.setAttribute('aria-expanded', open);
      menu.classList.toggle('open', open);
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) closeMenus(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $('.menu-btn[aria-expanded=true]');
    closeMenus();
    if (open) open.focus();
    if (nav?.classList.contains('open')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
  });

  /* ---------- year ---------- */
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- reveal on scroll ---------- */
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('in'));

  /* ---------- hero network canvas ---------- */
  const heroCv = $('#heroCanvas');
  if (heroCv) {
    const ctx = heroCv.getContext('2d');
    const cols = ['#A99BFF', '#4BE3A3', '#6FD3FF', '#FFC566'];
    let W, H, dpr, nodes = [], running = true, mouse = null;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = heroCv.clientWidth; H = heroCv.clientHeight;
      heroCv.width = W * dpr; heroCv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, W * H / 14000));
      nodes = Array.from({ length: n }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.4 + Math.random() * 2.2, c: cols[i % 4] }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(160,190,255,${(1 - d / 130) * .28})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      if (mouse) for (const n of nodes) {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (d < 170) { ctx.strokeStyle = `rgba(255,197,102,${(1 - d / 170) * .55})`; ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      for (const n of nodes) { ctx.fillStyle = n.c; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill(); }
    };
    const loop = () => { if (running) draw(); requestAnimationFrame(loop); };
    size(); draw();
    addEventListener('resize', () => { size(); draw(); });
    if (!reduced) {
      new IntersectionObserver(es => running = es[0].isIntersecting).observe(heroCv);
      heroCv.parentElement.addEventListener('pointermove', e => { const r = heroCv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
      heroCv.parentElement.addEventListener('pointerleave', () => mouse = null);
      loop();
    }
  }

  /* ---------- pathway finder (home) ---------- */
  const age = $('#ageRange');
  if (age) {
    const out = $('#ageOut'), res = $('#finderResult');
    const PATHS = [
      { max: 7, name: 'Start with story games', sub: 'Ages 6–7 · play together with a grown-up', items: [['Choice Island: 8 picture-story adventures', 'games/choice-island/index.html'], ['Life Journey: 7 chapters of everyday choices', 'program-life.html#play'], ['Talk prompts for families on each game', 'program-life.html']], go: ['Explore Life Skills', 'program-life.html'] },
      { max: 11, name: 'Young Explorers', sub: 'Ages 8–11 · games, visuals and hands-on play', items: [['Teach a computer with examples', 'program-ai.html#demo'], ['Make and crack secret codes', 'program-cyber.html#demo'], ['Choice Island and Life Journey', 'program-life.html#play']], go: ['See all programs', 'programs.html'] },
      { max: 14, name: 'Junior Innovators', sub: 'Ages 12–14 · guided experiments and first code', items: [['Summer camp (ages 12–18)', 'camps.html'], ['Beginner AI projects in Python', 'projects.html'], ['Build a qubit circuit', 'program-quantum.html#demo']], go: ['Summer Camps', 'camps.html'] },
      { max: 18, name: 'Advanced Innovators', sub: 'Ages 15–18 · real projects and problem solving', items: [['Quantum-AI summer camp 2027', 'camp-2027.html'], ['Intermediate and advanced AI notebooks', 'projects.html'], ['Practice security with safe challenges', 'resources.html']], go: ['See projects', 'projects.html'] },
      { max: 99, name: 'College Innovators', sub: 'Ages 18+ · labs, research and mentoring', items: [['Mentor at a summer camp', 'get-involved.html#volunteer'], ['Research workshops in AI, security and quantum', 'programs.html'], ['Advanced learning resources', 'resources.html']], go: ['Get Involved', 'get-involved.html'] }
    ];
    const ic = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
    const render = () => {
      const v = +age.value; out.textContent = v === 25 ? '25+' : v;
      const p = PATHS.find(p => v <= p.max);
      res.innerHTML = `<b>${p.name}</b><small>${p.sub}</small><ul>${p.items.map(([t, h]) => `<li>${ic}<a href="${h}">${t}</a></li>`).join('')}</ul><a class="btn light sm" href="${p.go[1]}">${p.go[0]}</a>`;
    };
    age.addEventListener('input', render); render();
  }

  /* ---------- tabs ---------- */
  $$('[data-tabs]').forEach(group => {
    const tabs = $$('[role=tab]', group);
    const select = (t, focus) => {
      tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  });

  /* ---------- filters ---------- */
  $$('[data-filter]').forEach(box => {
    const items = $$('[data-item]', box.parentElement), count = $('[data-count]', box.parentElement);
    const state = {};
    const apply = () => {
      let n = 0;
      items.forEach(it => {
        const ok = Object.entries(state).every(([g, v]) => v === 'all' || (it.dataset[g] || '').split(' ').includes(v));
        it.hidden = !ok; if (ok) n++;
      });
      if (count) count.textContent = n ? `Showing ${n} of ${items.length}` : 'Nothing matches both filters yet. Try another combination.';
    };
    $$('.fbtn', box).forEach(b => {
      const g = b.dataset.group;
      if (b.getAttribute('aria-pressed') === 'true') state[g] = b.dataset.value;
      b.addEventListener('click', () => {
        $$(`.fbtn[data-group="${g}"]`, box).forEach(x => x.setAttribute('aria-pressed', x === b));
        state[g] = b.dataset.value; apply();
      });
    });
    apply();
  });

  /* ---------- game stage ---------- */
  $$('[data-stage]').forEach(stage => {
    const frame = $('iframe', stage), cover = $('.stage-cover', stage), full = $('[data-full]', stage), btns = $$('[data-src]', stage);
    let current = btns.find(b => b.getAttribute('aria-pressed') === 'true') || btns[0];
    const load = () => { frame.src = current.dataset.src; frame.title = current.dataset.title; frame.hidden = false; cover.hidden = true; };
    const pick = b => {
      current = b;
      btns.forEach(x => x.setAttribute('aria-pressed', x === b));
      full.href = b.dataset.src;
      $('[data-cover-title]', stage).textContent = b.dataset.title;
      $('[data-cover-text]', stage).textContent = b.dataset.text;
      if (!frame.hidden) load();
    };
    btns.forEach(b => b.addEventListener('click', () => pick(b)));
    $('[data-play]', stage).addEventListener('click', load);
    if (location.hash === '#' + stage.id) setTimeout(() => $('[data-play]', stage).focus(), 300);
  });

  /* ---------- canvas helper ---------- */
  const fitCanvas = (cv, w, h) => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = h * dpr;
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return c;
  };

  /* ---------- AI demo: teach by example (k nearest neighbours) ---------- */
  const knn = $('#knnCanvas');
  if (knn) {
    const W = 480, H = 360, ctx = fitCanvas(knn, W, H);
    const COL = { a: '#FF5C8A', b: '#2E9BFF' }, NAME = { a: 'Cat', b: 'Dog' };
    const seed = () => [[90, 250, 'a'], [130, 285, 'a'], [70, 300, 'a'], [150, 240, 'a'], [110, 210, 'a'], [330, 110, 'b'], [380, 80, 'b'], [300, 150, 'b'], [400, 140, 'b'], [350, 60, 'b']].map(([x, y, c]) => ({ x, y, c }));
    let pts = seed(), mode = 'a', k = 3, probe = null;
    const read = $('#knnRead');
    const near = (x, y) => pts.map(p => ({ p, d: Math.hypot(p.x - x, p.y - y) })).sort((u, v) => u.d - v.d).slice(0, Math.min(k, pts.length));
    const guess = (x, y) => { const n = near(x, y); const a = n.filter(o => o.p.c === 'a').length; return { c: a * 2 > n.length ? 'a' : a * 2 < n.length ? 'b' : n[0].p.c, n, a }; };
    const draw = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      ctx.fillStyle = dark ? '#0F1C3A' : '#FFFFFF'; ctx.fillRect(0, 0, W, H);
      if (pts.length) for (let x = 0; x < W; x += 12) for (let y = 0; y < H; y += 12) {
        ctx.fillStyle = guess(x + 6, y + 6).c === 'a' ? 'rgba(255,92,138,.13)' : 'rgba(46,155,255,.13)'; ctx.fillRect(x, y, 12, 12);
      }
      ctx.fillStyle = dark ? '#97A3BF' : '#5D6A86'; ctx.font = '600 12px "Plus Jakarta Sans",sans-serif';
      ctx.fillText('Pointy ears →', W - 98, H - 10);
      ctx.save(); ctx.translate(14, 110); ctx.rotate(-Math.PI / 2); ctx.fillText('← Bigger size', 0, 0); ctx.restore();
      if (probe) {
        const g = guess(probe.x, probe.y);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,.5)' : 'rgba(11,21,48,.35)'; ctx.setLineDash([4, 4]);
        g.n.forEach(o => { ctx.beginPath(); ctx.moveTo(probe.x, probe.y); ctx.lineTo(o.p.x, o.p.y); ctx.stroke(); });
        ctx.setLineDash([]);
      }
      pts.forEach(p => { ctx.fillStyle = COL[p.c]; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, 7); ctx.fill(); ctx.stroke(); });
      if (probe) {
        const g = guess(probe.x, probe.y);
        ctx.fillStyle = COL[g.c]; ctx.strokeStyle = dark ? '#fff' : '#0B1530'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(probe.x + r * Math.cos(a), probe.y + r * Math.sin(a)); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        const same = g.c === 'a' ? g.a : g.n.length - g.a;
        read.innerHTML = `The AI guesses <b style="color:${COL[g.c]}">${NAME[g.c]}</b>: ${same} of the ${g.n.length} closest examples ${g.n.length === 1 ? 'is' : 'are'} ${NAME[g.c].toLowerCase()}s.`;
      } else read.textContent = pts.length ? `${pts.length} examples. The shaded colors show what the AI would guess anywhere on the map. Choose "Test" and tap to ask it.` : 'No examples yet. An AI with no examples cannot guess anything!';
    };
    knn.addEventListener('pointerdown', e => {
      const r = knn.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
      if (mode === 'test') probe = { x, y }; else pts.push({ x, y, c: mode });
      draw();
    });
    $$('[data-knn-mode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.knnMode; $$('[data-knn-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
    $$('[data-knn-k]').forEach(b => b.addEventListener('click', () => { k = +b.dataset.knnK; $$('[data-knn-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    $('#knnMess').addEventListener('click', () => { pts.push({ x: 340, y: 100, c: 'a' }, { x: 370, y: 120, c: 'a' }, { x: 320, y: 85, c: 'a' }); probe = { x: 352, y: 104 }; draw(); read.innerHTML += ' <br><b>Uh-oh:</b> mislabeled examples taught the AI something wrong. Bad data means bad guesses.'; });
    $('#knnReset').addEventListener('click', () => { pts = seed(); probe = null; draw(); });
    $('#knnClear').addEventListener('click', () => { pts = []; probe = null; draw(); });
    document.addEventListener('themechange', draw);
    draw();
  }

  /* ---------- Cyber demo: Caesar cipher ---------- */
  const cIn = $('#cipherIn');
  if (cIn) {
    const shift = $('#cipherShift'), out = $('#cipherOut'), sv = $('#shiftVal'), wheel = $('#wheelInner');
    let dir = 1;
    const enc = (t, s) => t.replace(/[a-z]/gi, ch => { const b = ch <= 'Z' ? 65 : 97; return String.fromCharCode((ch.charCodeAt(0) - b + s + 26 * 4) % 26 + b); });
    const run = () => { const s = +shift.value; sv.textContent = s; out.textContent = enc(cIn.value, s * dir) || ' '; if (wheel) wheel.setAttribute('transform', `rotate(${-s * 360 / 26} 160 160)`); const wn = $('#wheelNum'); if (wn) wn.textContent = s; };
    cIn.addEventListener('input', run); shift.addEventListener('input', run);
    $$('[data-cdir]').forEach(b => b.addEventListener('click', () => { dir = +b.dataset.cdir; $$('[data-cdir]').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }));
    run();
    const SECRET = 'NEVER SHARE YOUR PASSWORD', KEY = 7;
    const ct = enc(SECRET, KEY), cs = $('#crackShift'), co = $('#crackOut'), cm = $('#crackMsg');
    $('#crackText').textContent = ct;
    const crack = () => { const s = +cs.value; $('#crackVal').textContent = s; co.textContent = enc(ct, -s); const ok = s === KEY; cm.innerHTML = ok ? '<b>You cracked it!</b> A computer could try all 25 shifts in a blink. That is why real encryption uses keys with billions of billions of possibilities.' : 'Keep sliding until the message makes sense.'; cm.classList.toggle('readout', true); };
    cs.addEventListener('input', crack); crack();
  }

  /* ---------- Cyber demo: phishing quiz ---------- */
  $$('.msg').forEach(m => $$('button', m).forEach(b => b.addEventListener('click', () => {
    const right = b.dataset.ans === m.dataset.truth, v = $('.verdict', m);
    v.hidden = false; v.className = 'verdict ' + (right ? 'right' : 'wrong');
    v.innerHTML = `<b>${right ? 'Correct!' : 'Not quite.'}</b> ${m.dataset.why}`;
    $$('button', m).forEach(x => x.disabled = true);
    const done = $$('.msg .verdict:not([hidden])').length, score = $$('.msg .verdict.right').length, tot = $$('.msg').length;
    if (done === tot) $('#phishScore').innerHTML = `<b>You spotted ${score} of ${tot}.</b> Remember: urgency, prizes you never entered, and requests for passwords, codes or money are red flags. When unsure, ask a trusted adult.`;
  })));
  $('#phishReset')?.addEventListener('click', () => { $$('.msg').forEach(m => { $('.verdict', m).hidden = true; $$('button', m).forEach(x => x.disabled = false); }); $('#phishScore').textContent = ''; });

  /* ---------- Quantum demo: two-qubit simulator ---------- */
  const qc = $('#circuit');
  if (qc) {
    const S2 = Math.SQRT1_2;
    let ops = [], shots = null;
    const apply = (st, [g, q]) => {
      const s = st.slice(), bit = q === 0 ? 2 : 1;
      if (g === 'CX') { [s[2], s[3]] = [s[3], s[2]]; return s; }
      for (let i = 0; i < 4; i++) if (!(i & bit)) {
        const j = i | bit, a = s[i], b = s[j];
        if (g === 'X') { s[i] = b; s[j] = a; }
        if (g === 'H') { s[i] = (a + b) * S2; s[j] = (a - b) * S2; }
        if (g === 'Z') { s[j] = -b; }
      }
      return s;
    };
    const state = () => ops.reduce(apply, [1, 0, 0, 0]);
    const LBL = ['00', '01', '10', '11'];
    const fmt = st => st.map((a, i) => Math.abs(a) < 1e-9 ? '' : `${a < 0 ? '− ' : '+ '}${Math.abs(a).toFixed(2)}|${LBL[i]}⟩`).filter(Boolean).join(' ').replace(/^\+ /, '');
    const draw = () => {
      const st = state(), P = st.map(a => a * a);
      const col = 64, w = Math.max(560, 110 + ops.length * col + 40), dark = document.documentElement.dataset.theme === 'dark';
      const ink = dark ? '#EEF2FB' : '#0B1530', line = dark ? '#3A4D7A' : '#B9C4DA', pc = css('--quantum');
      let g = `<svg viewBox="0 0 ${w} 150" class="circuit" role="img" aria-label="Circuit with ${ops.length} gates: ${ops.map(o => o[0] + (o[0] === 'CX' ? '' : ' on q' + o[1])).join(', ') || 'none'}">`;
      [0, 1].forEach(q => { const y = 45 + q * 60; g += `<text x="16" y="${y + 5}" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="15" fill="${ink}">q${q} |0⟩</text><line x1="80" y1="${y}" x2="${w - 20}" y2="${y}" stroke="${line}" stroke-width="2"/>`; });
      ops.forEach(([o, q], i) => {
        const x = 110 + i * col;
        if (o === 'CX') g += `<line x1="${x}" y1="45" x2="${x}" y2="105" stroke="${pc}" stroke-width="2.5"/><circle cx="${x}" cy="45" r="7" fill="${pc}"/><circle cx="${x}" cy="105" r="14" fill="none" stroke="${pc}" stroke-width="2.5"/><path d="M${x - 14} 105h28M${x} 91v28" stroke="${pc}" stroke-width="2.5"/>`;
        else { const y = 45 + q * 60; g += `<rect x="${x - 19}" y="${y - 19}" width="38" height="38" rx="8" fill="${pc}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="18" fill="#fff">${o}</text>`; }
      });
      if (!ops.length) g += `<text x="${w / 2}" y="80" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="14" fill="${line}">Add gates to build your circuit</text>`;
      qc.innerHTML = g + '</svg>';
      $('#qBars').innerHTML = LBL.map((l, i) => { const v = shots ? shots[i] / 100 : P[i]; return `<div class="bar"><b>${shots ? shots[i] : Math.round(P[i] * 100) + '%'}</b><i style="height:${Math.max(1, v * 100)}%"></i><span>|${l}⟩</span></div>`; }).join('');
      $('#qMode').textContent = shots ? 'Results of measuring 100 times' : 'Chance of each result';
      $('#qState').textContent = 'State: ' + fmt(st);
      const ent = Math.abs(P[0] - .5) < 1e-6 && Math.abs(P[3] - .5) < 1e-6 || Math.abs(P[1] - .5) < 1e-6 && Math.abs(P[2] - .5) < 1e-6;
      const nz = P.filter(p => p > 1e-9).length;
      $('#qExplain').innerHTML = ent && ops.some(o => o[0] === 'CX') ? '<b>Entangled!</b> The two qubits now act as a team: measure one and you instantly know the other. You will only ever see matching pairs.' : nz === 1 ? 'No superposition: this circuit always gives the same answer, just like a regular bit.' : nz === 4 ? '<b>Full superposition:</b> all four answers are equally likely until you measure.' : '<b>Superposition:</b> the qubits hold more than one possibility at once. Measuring picks one at random.';
    };
    $$('[data-gate]').forEach(b => b.addEventListener('click', () => { if (ops.length >= 10) return; const [g, q] = b.dataset.gate.split(':'); ops.push([g, +q]); shots = null; draw(); }));
    $('#qRun').addEventListener('click', () => { const P = state().map(a => a * a); shots = [0, 0, 0, 0]; for (let i = 0; i < 100; i++) { let r = Math.random(), j = 0; while (j < 3 && r > P[j]) { r -= P[j]; j++; } shots[j]++; } draw(); });
    $('#qUndo').addEventListener('click', () => { ops.pop(); shots = null; draw(); });
    $('#qReset').addEventListener('click', () => { ops = []; shots = null; draw(); });
    $$('[data-preset]').forEach(b => b.addEventListener('click', () => { ops = { super: [['H', 0]], bell: [['H', 0], ['CX', 0]], flip: [['X', 0], ['X', 1]] }[b.dataset.preset].map(o => o.slice()); shots = null; draw(); }));
    document.addEventListener('themechange', draw);
    draw();
  }

  /* ---------- presentation checklist ---------- */
  const checks = $$('[data-check]');
  if (checks.length) {
    const key = 'fil-checklist', prog = $('#checkProg');
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    const upd = () => { const n = checks.filter(c => c.checked).length; prog.textContent = n === checks.length ? 'Your team is ready to present!' : `${n} of ${checks.length} ready`; };
    checks.forEach(c => { c.checked = !!saved[c.dataset.check]; c.addEventListener('change', () => { saved[c.dataset.check] = c.checked; try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} upd(); }); });
    upd();
  }

  /* ---------- contact form: opens the visitor's own email app ---------- */
  const form = $('#contactForm');
  if (form) {
    const pre = new URLSearchParams(location.search).get('topic');
    if (pre && form.topic.querySelector(`option[value="${pre}"]`)) form.topic.value = pre;
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const f = Object.fromEntries(new FormData(form));
      const subject = `Future Innovators Lab: ${f.topic}`;
      const body = `Name: ${f.name}\nEmail: ${f.email}\nI am a: ${f.role}\nTopic: ${f.topic}\n\n${f.message}`;
      location.href = `mailto:${LAB_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $('#formNote').hidden = false;
    });
  }
})();
