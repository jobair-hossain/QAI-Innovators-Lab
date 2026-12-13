/* Quantum-AI Innovators Lab: shared behavior. No cookies or personal data; the only outside call is the anonymous visitor counter. */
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

  /* ---------- quantum field: interactive banner background ----------
     Each dot is a "qubit" in superposition: its color drifts between |0> (cyan) and |1> (violet).
     Pairs joined by a wave line are entangled: they always show opposite colors.
     Moving the pointer measures nearby qubits (they collapse to 0 or 1 and orbit the pointer).
     Clicking or tapping sends out an interference wave that pushes them away. */
  $$('canvas.qfield').forEach(cv => {
    const host = cv.parentElement, ctx = cv.getContext('2d');
    const big = cv.id === 'heroCanvas';
    const C0 = [111, 211, 255], C1 = [169, 155, 255], GOLD = '255,197,102';
    let W, H, dpr, qs = [], pairs = [], waves = [], mouse = null, running = true, t = 0;
    const mix = (a, b, k) => `${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)}`;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(big ? 84 : 46, W * H / (big ? 13000 : 16000)));
      qs = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
        r: 1.6 + Math.random() * 2.4, th: Math.random() * 6.28, w: .006 + Math.random() * .018,
        orb: Math.random() < .18, oa: Math.random() * 6.28, tilt: Math.random() * 3.14,
        m: 0, bit: 0, mate: null
      }));
      pairs = [];
      for (let i = 0; i + 1 < qs.length && pairs.length < Math.round(n / 7); i += 2) { qs[i].mate = qs[i + 1]; qs[i + 1].mate = qs[i]; pairs.push([qs[i], qs[i + 1]]); }
    };
    const prob1 = q => q.mate && qs.indexOf(q) % 2 ? 1 - (Math.sin(q.mate.th) + 1) / 2 : (Math.sin(q.th) + 1) / 2;
    const step = () => {
      t++;
      for (const q of qs) {
        q.th += q.w; q.oa += .03;
        if (mouse) {
          const dx = mouse.x - q.x, dy = mouse.y - q.y, d = Math.hypot(dx, dy);
          if (d < 150) {
            if (q.m < .05) {
              q.bit = q.mate && q.mate.m > .05 ? 1 - q.mate.bit : (Math.random() < prob1(q) ? 1 : 0);
              if (q.mate) { q.mate.bit = 1 - q.bit; q.mate.m = Math.max(q.mate.m, .9); }
            }
            q.m = Math.min(1, q.m + .08);
            q.vx += (-dy / d) * .03 + dx / d * .004; q.vy += (dx / d) * .03 + dy / d * .004;
          }
        }
        if (!mouse || Math.hypot(mouse.x - q.x, mouse.y - q.y) > 150) q.m = Math.max(0, q.m - .012);
        for (const wv of waves) {
          const d = Math.hypot(q.x - wv.x, q.y - wv.y);
          if (Math.abs(d - wv.r) < 14 && d > 1) { const f = 1.6 * (1 - wv.r / wv.max); q.vx += (q.x - wv.x) / d * f; q.vy += (q.y - wv.y) / d * f; }
        }
        const sp = Math.hypot(q.vx, q.vy), max = mouse ? 2.2 : 1.6;
        if (sp > max) { q.vx *= max / sp; q.vy *= max / sp; }
        q.vx *= .985; q.vy *= .985;
        if (sp < .12) { q.vx += (Math.random() - .5) * .04; q.vy += (Math.random() - .5) * .04; }
        q.x += q.vx; q.y += q.vy;
        if (q.x < -10) q.x = W + 10; if (q.x > W + 10) q.x = -10;
        if (q.y < -10) q.y = H + 10; if (q.y > H + 10) q.y = -10;
      }
      waves = waves.filter(wv => (wv.r += 5) < wv.max);
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      // probability waves drifting across the banner
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = `rgba(${k === 1 ? '169,155,255' : '111,211,255'},${.07 + k * .02})`;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12) {
          const y = H * (.3 + k * .22) + Math.sin(x * (.006 + k * .002) + t * (.012 + k * .004)) * (26 + k * 8) * Math.sin(t * .004 + k);
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      // faint links between nearby qubits
      for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) {
        const a = qs[i], b = qs[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110 && a.mate !== b) { ctx.strokeStyle = `rgba(160,190,255,${(1 - d / 110) * .16})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      // entangled pairs: a wavy line that pulses
      for (const [a, b] of pairs) {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d > 320 || d < 1) continue;
        const nx = -dy / d, ny = dx / d, amp = 5 + 3 * Math.sin(t * .05), al = (1 - d / 320) * (.35 + .4 * Math.max(a.m, b.m));
        ctx.strokeStyle = `rgba(${GOLD},${al})`; ctx.lineWidth = 1.3; ctx.setLineDash([]);
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const k = s / 24, off = Math.sin(k * Math.PI * 4 - t * .12) * amp * Math.sin(k * Math.PI);
          const x = a.x + dx * k + nx * off, y = a.y + dy * k + ny * off;
          s ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      // measurement field around the pointer
      if (mouse) {
        ctx.save(); ctx.translate(mouse.x, mouse.y); ctx.rotate(t * .01);
        ctx.strokeStyle = `rgba(${GOLD},.35)`; ctx.setLineDash([4, 10]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, 150, 0, 6.29); ctx.stroke();
        ctx.setLineDash([]); ctx.strokeStyle = `rgba(${GOLD},.18)`; ctx.beginPath(); ctx.arc(0, 0, 70 + 8 * Math.sin(t * .06), 0, 6.29); ctx.stroke();
        ctx.restore();
      }
      // interference ripples
      for (const wv of waves) {
        const a = 1 - wv.r / wv.max;
        for (const off of [0, 18, 36]) if (wv.r - off > 0) { ctx.strokeStyle = `rgba(111,211,255,${a * (.5 - off / 100)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wv.x, wv.y, wv.r - off, 0, 6.29); ctx.stroke(); }
      }
      // the qubits
      ctx.font = '600 11px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      for (const q of qs) {
        const sup = prob1(q), k = q.m > 0 ? sup * (1 - q.m) + q.bit * q.m : sup;
        const col = mix(C0, C1, k), r = q.r + q.m * 1.6;
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 4);
        g.addColorStop(0, `rgba(${col},.55)`); g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, r * 4, 0, 6.29); ctx.fill();
        ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 6.29); ctx.fill();
        if (q.orb) {
          ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.tilt);
          ctx.strokeStyle = `rgba(${col},.35)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, r * 5, r * 2, 0, 0, 6.29); ctx.stroke();
          ctx.fillStyle = `rgba(${col},.9)`; ctx.beginPath(); ctx.arc(Math.cos(q.oa) * r * 5, Math.sin(q.oa) * r * 2, 1.4, 0, 6.29); ctx.fill();
          ctx.restore();
        }
        if (q.m > .6) { ctx.fillStyle = `rgba(255,255,255,${(q.m - .6) * 2.2})`; ctx.fillText(q.bit ? '|1⟩' : '|0⟩', q.x, q.y - r - 8); }
      }
    };
    const loop = () => { if (running && W) { step(); draw(); } requestAnimationFrame(loop); };
    size(); if (W) draw();
    addEventListener('resize', () => { size(); if (W) draw(); });
    if (reduced) return;
    new IntersectionObserver(es => running = es[0].isIntersecting).observe(cv);
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    host.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') mouse = pos(e); });
    host.addEventListener('pointerleave', () => mouse = null);
    host.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button,input,select,textarea,label,.hero-panel')) return;
      const p = pos(e);
      waves.push({ x: p.x, y: p.y, r: 0, max: Math.max(W, H) * .6 });
    });
    loop();
  });

  /* ---------- hover: spotlight that follows the pointer, gentle 3D tilt ---------- */
  if (!reduced && matchMedia('(hover: hover)').matches) {
    const tiltSel = '.card.hover, .prog-card, .game-card, .stat, .person-card, .res, .proj';
    document.addEventListener('pointermove', e => {
      const el = e.target.closest('.card, .stat, .tab, .hero-panel, .msg');
      if (!el) return;
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty('--mx', x + 'px'); el.style.setProperty('--my', y + 'px');
      if (el.matches(tiltSel) && !el.querySelector('input,textarea,select,canvas,iframe')) {
        const rx = ((y / r.height) - .5) * -5, ry = ((x / r.width) - .5) * 5;
        el.style.setProperty('--tilt', `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
      }
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      const el = e.target.closest('.card, .stat');
      if (el && !el.contains(e.relatedTarget)) el.style.removeProperty('--tilt');
    });
  }

  /* ---------- visitor counter and visitor insights ----------
     Totals: the free Abacus counter (abacus.jasoncameron.dev), no account needed.
     Locations: a new visitor's approximate country, continent and US state (from get.geojs.io) add 1 to
       counters on the same service, once per browser. No IP addresses, cities, cookies or personal data are kept.
     Every 3 hours the GitHub workflow .github/workflows/visitor-stats.yml gathers those counts into
     visitor-stats.json on this repository's "stats" branch, which the Visitor insights panel reads (STATS_URL). */
  const COUNTER = { api: 'https://abacus.jasoncameron.dev', ns: 'uca-quantum-ai-innovators-lab' };
  const STATS_URL = 'https://raw.githubusercontent.com/jobair-hossain/QAI-Innovators-Lab/stats/visitor-stats.json';
  const vBoxes = $$('[data-visits]');
  if (vBoxes.length && window.fetch) {
    const local = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
    const ns = COUNTER.ns + (local ? '-dev' : '');
    let demo = false;   // on your own computer, sample data is shown if no real locations exist yet
    const store = (k, v) => { try { const o = localStorage.getItem(k); if (v !== undefined) localStorage.setItem(k, v); return o; } catch (e) { return '1'; } };
    const seen = !!store('qail-seen', '1');
    const call = (op, key) => fetch(`${COUNTER.api}/${op}/${ns}/${key}`)
      .then(r => r.ok ? r.json() : null).then(j => j && typeof j.value === 'number' ? j.value : null).catch(() => null);
    const fmt = n => n.toLocaleString('en-US');
    const roll = (el, to) => {
      if (reduced) { el.textContent = fmt(to); return; }
      const from = Math.max(0, Math.round(to * .82)), t0 = performance.now(), dur = 1400;
      const tick = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    const STATES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', PR: 'Puerto Rico' };
    // tile-grid map of the United States: [row, column]
    const GRID = { AK: [0, 0], ME: [0, 10], WI: [1, 5], VT: [1, 9], NH: [1, 10], WA: [2, 0], ID: [2, 1], MT: [2, 2], ND: [2, 3], MN: [2, 4], IL: [2, 5], MI: [2, 6], NY: [2, 8], MA: [2, 9], OR: [3, 0], NV: [3, 1], WY: [3, 2], SD: [3, 3], IA: [3, 4], IN: [3, 5], OH: [3, 6], PA: [3, 7], NJ: [3, 8], CT: [3, 9], RI: [3, 10], CA: [4, 0], UT: [4, 1], CO: [4, 2], NE: [4, 3], MO: [4, 4], KY: [4, 5], WV: [4, 6], VA: [4, 7], MD: [4, 8], DE: [4, 9], AZ: [5, 1], NM: [5, 2], KS: [5, 3], AR: [5, 4], TN: [5, 5], NC: [5, 6], SC: [5, 7], DC: [5, 8], OK: [6, 3], LA: [6, 4], MS: [6, 5], AL: [6, 6], GA: [6, 7], HI: [7, 0], TX: [7, 3], FL: [7, 8], PR: [7, 10] };
    const CONT = { NA: 'North America', SA: 'South America', EU: 'Europe', AS: 'Asia', AF: 'Africa', OC: 'Oceania', AN: 'Antarctica' };
    const CONT_COL = { NA: '#0A9BE0', AS: '#7357FF', EU: '#0FA968', AF: '#F08A00', SA: '#E8476B', OC: '#14B8A6', AN: '#94A3B8' };
    const names = (() => { try { return new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { return null; } })();
    const cname = c => (names && names.of(c)) || c;
    const flag = c => /^[A-Z]{2}$/.test(c) ? String.fromCodePoint(...[...c].map(ch => 127397 + ch.charCodeAt(0))) : '🌐';
    const SAMPLE = { countries: { US: 42, BD: 9, IN: 6, CA: 4, GB: 3, DE: 2, MY: 2, NG: 1, AU: 1, JP: 1 }, states: { AR: 24, TX: 5, CA: 3, NY: 2, TN: 2, MO: 1, OK: 1, GA: 1, FL: 1, IL: 1, WA: 1 }, continents: { NA: 46, AS: 18, EU: 5, AF: 1, OC: 1 } };

    // add this browser's approximate location once
    const recordGeo = () => {
      if (local || store('qail-geo')) return Promise.resolve();
      store('qail-geo', '1');
      return fetch('https://get.geojs.io/v1/ip/geo.json').then(r => r.json()).then(g => {
        const cc = (g.country_code || '').toUpperCase(), ct = (g.continent_code || '').toUpperCase();
        const jobs = [];
        if (/^[A-Z]{2}$/.test(cc)) jobs.push(call('hit', 'geo-c-' + cc));
        if (CONT[ct]) jobs.push(call('hit', 'geo-k-' + ct));
        const st = cc === 'US' && Object.keys(STATES).find(k => STATES[k] === g.region);
        if (st) jobs.push(call('hit', 'geo-s-' + st));
        return Promise.all(jobs);
      }).catch(() => {});
    };
    const loadGeo = () => fetch(STATS_URL).then(r => r.ok ? r.json() : null).catch(() => null)
      .then(g => (g && sum(g.countries)) || !local ? g : (demo = true, SAMPLE));

    let totals = { v: null, p: null }, geo = null;
    const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
    const sorted = o => Object.entries(o || {}).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);

    /* ----- the insights dialog ----- */
    let dlg = null;
    const buildDialog = () => {
      dlg = document.createElement('dialog');
      dlg.className = 'vdialog'; dlg.setAttribute('aria-labelledby', 'vdTitle');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => document.documentElement.classList.remove('vd-open'));
    };
    const tile = (label, val, sub, cls) => `<div class="vd-kpi ${cls}"><span>${label}</span><b>${val == null ? '–' : fmt(val)}</b><small>${sub}</small></div>`;
    const renderDialog = () => {
      const C = sorted(geo.countries), S = sorted(geo.states), K = sorted(geo.continents);
      const cTot = sum(geo.countries) || 1, sTot = sum(geo.states) || 1, kTot = sum(geo.continents) || 1;
      const maxS = S.length ? S[0][1] : 1, maxC = C.length ? C[0][1] : 1;
      const ago = geo.updated ? Math.max(0, Math.round((Date.now() - Date.parse(geo.updated)) / 60000)) : null;
      const now = ago == null ? 'recently' : ago < 2 ? 'just now' : ago < 90 ? ago + ' minutes ago' : Math.round(ago / 60) + ' hours ago';
      const rows = C.map(([c, n], i) => `<li class="vd-row${i >= 8 ? ' more' : ''}" data-cc="${c}" tabindex="0"><span class="vd-flag" aria-hidden="true">${flag(c)}</span><span class="vd-name">${cname(c)}${c === 'US' ? '<small>See states</small>' : ''}</span><span class="vd-bar"><i style="width:${(n / maxC * 100).toFixed(1)}%"></i></span><b>${fmt(n)}</b><span class="vd-pct">${Math.round(n / cTot * 100)}%</span></li>`).join('');
      const cont = K.map(([k, n]) => `<span class="vd-seg" style="flex:${n};background:${CONT_COL[k]}" title="${CONT[k]}: ${fmt(n)} (${Math.round(n / kTot * 100)}%)"></span>`).join('');
      const contKey = K.map(([k, n]) => `<li><i style="background:${CONT_COL[k]}"></i>${CONT[k]} <b>${Math.round(n / kTot * 100)}%</b></li>`).join('');
      const level = n => !n ? 0 : Math.min(5, 1 + Math.floor(Math.sqrt(n / maxS) * 4.999));
      const tiles = Object.entries(GRID).map(([s, [r, c]]) => { const n = (geo.states || {})[s] || 0; return `<button type="button" class="vd-st l${level(n)}" style="grid-row:${r + 1};grid-column:${c + 1}" data-st="${s}" aria-label="${STATES[s]}: ${n} visitor${n === 1 ? '' : 's'}">${s}</button>`; }).join('');
      const topS = S.slice(0, 6).map(([s, n]) => `<li data-st="${s}"><span>${STATES[s]}</span><span class="vd-bar"><i style="width:${(n / maxS * 100).toFixed(1)}%"></i></span><b>${fmt(n)}</b></li>`).join('');
      dlg.innerHTML = `<div class="vd-in">
<div class="vd-head"><div><p class="eyebrow"><span class="live" aria-hidden="true"></span>${demo ? 'Sample data · preview on your computer' : 'Live statistics'}</p><h2 id="vdTitle">Visitor insights</h2><p class="muted">Locations updated ${now} (every 3 hours). They are approximate and counted once per visitor.</p></div><button type="button" class="icon-btn vd-close" aria-label="Close">✕</button></div>
<div class="vd-kpis">${tile('Visitors', totals.v, 'unique browsers', 'p-ai')}${tile('Page views', totals.p, 'all pages', 'p-quantum')}${tile('Countries', C.length, 'and territories', 'p-cyber')}${tile('US states', S.length, 'of 50 + DC', 'p-life')}</div>
<div class="vd-tabs" role="tablist" aria-label="Visitor locations"><button role="tab" id="vdt-w" aria-controls="vdp-w" aria-selected="true">🌍 World</button><button role="tab" id="vdt-u" aria-controls="vdp-u" aria-selected="false" tabindex="-1">🇺🇸 United States</button></div>
<section class="vd-panel" role="tabpanel" id="vdp-w" aria-labelledby="vdt-w">
${K.length ? `<div class="vd-cont"><div class="vd-stack" aria-hidden="true">${cont}</div><ul>${contKey}</ul></div>` : ''}
${C.length ? `<ol class="vd-list">${rows}</ol>${C.length > 8 ? `<button type="button" class="btn sm ghost vd-all">Show all ${C.length} countries</button>` : ''}` : '<p class="muted">No locations recorded yet.</p>'}
</section>
<section class="vd-panel" role="tabpanel" id="vdp-u" aria-labelledby="vdt-u" hidden>
<div class="vd-us"><div class="vd-map-wrap"><div class="vd-map">${tiles}</div><div class="vd-legend"><span>Fewer</span>${[1, 2, 3, 4, 5].map(l => `<i class="l${l}"></i>`).join('')}<span>More</span></div></div>
<div class="vd-side"><div class="vd-detail" aria-live="polite"><p class="muted">Hover over or tap a state to see its visitors.</p></div><h3>Top states</h3>${S.length ? `<ol class="vd-top">${topS}</ol>` : '<p class="muted">No states recorded yet.</p>'}</div></div>
</section>
<p class="vd-foot muted">Counted anonymously: only the country, continent and US state of each new visitor are kept, never IP addresses or names.</p></div>`;
      const tabs = $$('[role=tab]', dlg);
      const pick = t => { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls'), dlg).hidden = !on; }); };
      tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; pick(n); n.focus(); } }); });
      $('.vd-close', dlg).addEventListener('click', () => dlg.close());
      $('.vd-all', dlg)?.addEventListener('click', e => { dlg.classList.add('show-all'); e.target.remove(); });
      $$('.vd-row', dlg).forEach(r => { const go = () => { if (r.dataset.cc === 'US') pick(tabs[1]); }; r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); });
      const detail = $('.vd-detail', dlg);
      const show = s => {
        const n = (geo.states || {})[s] || 0;
        $$('.vd-st', dlg).forEach(b => b.classList.toggle('sel', b.dataset.st === s));
        $$('.vd-top li', dlg).forEach(li => li.classList.toggle('sel', li.dataset.st === s));
        detail.innerHTML = `<p class="vd-dname">${STATES[s]}</p><p><b>${fmt(n)}</b> visitor${n === 1 ? '' : 's'}${n ? ` · ${Math.round(n / sTot * 100)}% of US visitors` : ''}</p>`;
      };
      $$('.vd-st, .vd-top li', dlg).forEach(b => { b.addEventListener('pointerenter', () => show(b.dataset.st)); b.addEventListener('focus', () => show(b.dataset.st)); b.addEventListener('click', () => show(b.dataset.st)); });
      if (S.length) show(S[0][0]);
    };
    const open = () => { if (!geo) return; renderDialog(); document.documentElement.classList.add('vd-open'); dlg.showModal(); };

    Promise.all([call(seen ? 'get' : 'hit', 'visitors'), call('hit', 'pageviews'), recordGeo().then(loadGeo)]).then(([v, p, g]) => {
      totals = { v, p };
      geo = g && sum(g.countries) ? { countries: g.countries || {}, states: g.states || {}, continents: g.continents || {}, updated: g.updated } : null;
      if (v == null && p == null && !geo) return;
      if (geo) buildDialog();
      vBoxes.forEach(box => {
        $$('[data-v]', box).forEach(el => {
          const k = el.dataset.v, n = k === 'visitors' ? v : k === 'pageviews' ? p : k === 'countries' && geo ? Object.keys(geo.countries).length : null;
          if (n != null) { roll(el, n); el.closest('.v-item').hidden = false; } else el.closest('.v-item').hidden = true;
        });
        if (geo) { box.classList.add('has-geo'); box.addEventListener('click', open); }
        else { box.setAttribute('aria-disabled', 'true'); box.tabIndex = -1; }
        box.hidden = false;
      });
    });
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

  /* ---------- Quantum demo: two-qubit simulator with Bloch spheres ----------
     State: 4 complex amplitudes, index = q0*2 + q1. Gates: H, X, Z, S, T on one qubit; CNOT (q0 controls q1). */
  const qc = $('#circuit');
  if (qc) {
    const S2 = Math.SQRT1_2, EPS = 1e-9;
    let ops = [], shots = null;
    const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const PH = { S: [0, 1], T: [S2, S2], Z: [-1, 0] };
    const apply = (st, [g, q]) => {
      const s = st.map(a => a.slice()), bit = q === 0 ? 2 : 1;
      if (g === 'CX') { [s[2], s[3]] = [s[3], s[2]]; return s; }
      for (let i = 0; i < 4; i++) if (!(i & bit)) {
        const j = i | bit, a = s[i], b = s[j];
        if (g === 'X') { s[i] = b; s[j] = a; }
        if (g === 'H') { s[i] = [(a[0] + b[0]) * S2, (a[1] + b[1]) * S2]; s[j] = [(a[0] - b[0]) * S2, (a[1] - b[1]) * S2]; }
        if (PH[g]) s[j] = cmul(b, PH[g]);
      }
      return s;
    };
    const state = () => ops.reduce(apply, [[1, 0], [0, 0], [0, 0], [0, 0]]);
    const prob = st => st.map(a => a[0] * a[0] + a[1] * a[1]);
    const LBL = ['00', '01', '10', '11'];
    const num = v => Math.abs(v).toFixed(2);
    const amp = ([r, i]) => Math.abs(i) < EPS ? { neg: r < 0, s: num(r) } : Math.abs(r) < EPS ? { neg: i < 0, s: num(i) + 'i' } : { neg: false, s: `(${r.toFixed(2)}${i < 0 ? '−' : '+'}${num(i)}i)` };
    const fmt = st => st.map((a, k) => { if (Math.hypot(...a) < EPS) return ''; const m = amp(a); return `${m.neg ? '− ' : '+ '}${m.s}|${LBL[k]}⟩`; }).filter(Boolean).join(' ').replace(/^\+ /, '').replace(/^− /, '−');
    // Bloch vector of one qubit, from its reduced density matrix
    const bloch = (st, q) => {
      const A = (x, y) => q === 0 ? st[x * 2 + y] : st[y * 2 + x];   // A(qubit value, other qubit value)
      let r00 = 0, r11 = 0, re = 0, im = 0;
      for (let k = 0; k < 2; k++) {
        const a = A(0, k), b = A(1, k);
        r00 += a[0] * a[0] + a[1] * a[1]; r11 += b[0] * b[0] + b[1] * b[1];
        re += a[0] * b[0] + a[1] * b[1]; im += a[1] * b[0] - a[0] * b[1];   // a * conj(b)
      }
      return [2 * re, -2 * im, r00 - r11];
    };

    /* ----- Bloch sphere drawing ----- */
    const spheres = [0, 1].map(q => {
      const cv = $('#bloch' + q);
      return cv && { q, cv, ctx: cv.getContext('2d'), cur: [0, 0, 1], target: [0, 0, 1], yaw: -0.6, pitch: 0.32, drag: null };
    }).filter(Boolean);
    const len = v => Math.hypot(v[0], v[1], v[2]);
    const toward = (a, b, t) => {   // move along the sphere surface, shrinking or growing as needed
      const la = len(a), lb = len(b), l = la + (lb - la) * t;
      if (la < 1e-3 || lb < 1e-3) return a.map((x, i) => x + (b[i] - x) * t);
      const ua = a.map(x => x / la), ub = b.map(x => x / lb);
      let d = Math.max(-1, Math.min(1, ua[0] * ub[0] + ua[1] * ub[1] + ua[2] * ub[2])), w = Math.acos(d);
      if (w < 1e-4) return ub.map(x => x * l);
      let perp;
      if (Math.PI - w < 1e-3) { perp = Math.abs(ua[0]) < .9 ? [1, 0, 0] : [0, 1, 0]; }
      else perp = ub.map((x, i) => x - d * ua[i]);
      const pl = len(perp); perp = perp.map(x => x / pl);
      const ang = w * t;
      return ua.map((x, i) => (x * Math.cos(ang) + perp[i] * Math.sin(ang)) * l);
    };
    const drawSphere = s => {
      const { cv, ctx } = s, dpr = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth;
      if (!W) return;
      if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(W * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, W);
      const dark = document.documentElement.dataset.theme === 'dark';
      const ink = dark ? '#EEF2FB' : '#0B1530', faint = dark ? 'rgba(160,180,230,.28)' : 'rgba(40,60,110,.22)', pc = css('--quantum') || '#0A9BE0', gold = '#F5A623';
      const R = W * .34, cx = W / 2, cy = W / 2 + 4;
      const cy_ = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
      const P = ([x, y, z]) => { const x1 = x * cy_ - y * sy, y1 = x * sy + y * cy_; return { x: cx + x1 * R, y: cy - (y1 * sp + z * cp) * R, d: y1 * cp - z * sp }; };
      // body
      const g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R * 1.05);
      g.addColorStop(0, dark ? 'rgba(111,211,255,.22)' : 'rgba(10,155,224,.12)'); g.addColorStop(1, dark ? 'rgba(20,40,90,.25)' : 'rgba(10,155,224,.03)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.29); ctx.fill();
      ctx.strokeStyle = faint; ctx.lineWidth = 1.4; ctx.stroke();
      // equator and meridians: back half dashed, front half solid
      const ring = (f, col, wdt) => {
        for (const front of [false, true]) {
          ctx.beginPath(); ctx.setLineDash(front ? [] : [3, 5]); ctx.strokeStyle = col; ctx.lineWidth = wdt;
          let on = false;
          for (let k = 0; k <= 72; k++) { const p = P(f(k / 72 * 6.2832)); const vis = front ? p.d <= 0 : p.d > 0; if (vis) { on ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); on = true; } else on = false; }
          ctx.stroke();
        }
        ctx.setLineDash([]);
      };
      ring(t => [Math.cos(t), Math.sin(t), 0], dark ? 'rgba(160,190,255,.45)' : 'rgba(40,70,140,.35)', 1.3);
      ring(t => [Math.cos(t), 0, Math.sin(t)], faint, 1);
      ring(t => [0, Math.cos(t), Math.sin(t)], faint, 1);
      // axes and labels
      const axes = [[[0, 0, 1], '|0⟩'], [[0, 0, -1], '|1⟩'], [[1, 0, 0], '|+⟩'], [[-1, 0, 0], '|−⟩'], [[0, 1, 0], '|+i⟩'], [[0, -1, 0], '|−i⟩']];
      ctx.font = `700 ${Math.max(11, W * .045)}px "Space Grotesk", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const o = P([0, 0, 0]);
      for (const [v, t] of axes) {
        const p = P(v), q = P(v.map(x => x * 1.2));
        ctx.strokeStyle = faint; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalAlpha = p.d > .2 ? .45 : 1; ctx.fillStyle = (t === '|0⟩' || t === '|1⟩') ? ink : (dark ? '#9FB4E0' : '#5A6A8C');
        ctx.fillText(t, q.x, q.y); ctx.globalAlpha = 1;
      }
      // the state arrow
      const v = s.cur, L = len(v), tip = P(v);
      if (L > .03) {
        const foot = P([v[0], v[1], 0]);
        ctx.strokeStyle = gold; ctx.globalAlpha = .55; ctx.setLineDash([2, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(foot.x, foot.y); ctx.lineTo(tip.x, tip.y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        ctx.strokeStyle = pc; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
        const gl = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 16);
        gl.addColorStop(0, 'rgba(245,166,35,.6)'); gl.addColorStop(1, 'rgba(245,166,35,0)');
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(tip.x, tip.y, 16, 0, 6.29); ctx.fill();
        ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(tip.x, tip.y, 6.5, 0, 6.29); ctx.fill();
      }
      if (L < .98) {   // a shortened arrow means this qubit is entangled with the other
        ctx.strokeStyle = gold; ctx.globalAlpha = .5 * (1 - L); ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(o.x, o.y, R * .16 + 4 * Math.sin(performance.now() / 300), 0, 6.29); ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = pc; ctx.beginPath(); ctx.arc(o.x, o.y, 3, 0, 6.29); ctx.fill();
      ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.font = `700 ${Math.max(13, W * .06)}px "Space Grotesk", sans-serif`; ctx.fillText('q' + s.q, 10, 18);
    };
    const caption = (q, v) => {
      const el = $('#blochCap' + q); if (!el) return;
      const L = len(v), p0 = Math.round((1 + v[2]) / 2 * 100);
      el.innerHTML = L < .02 ? `<b>Fully entangled.</b> The arrow has shrunk to the center: on its own, q${q} is a perfect 50/50 coin.` :
        L < .98 ? `<b>Partly entangled.</b> Arrow length ${L.toFixed(2)}. q${q} gives |0⟩ ${p0}% of the time.` :
        `q${q} gives <b>|0⟩ ${p0}%</b> and <b>|1⟩ ${100 - p0}%</b> of the time.` + (Math.hypot(v[0], v[1]) > .05 && Math.abs(v[2]) < .98 ? ` Its phase points the arrow ${Math.round(((Math.atan2(v[1], v[0]) * 180 / Math.PI) + 360) % 360)}° around the equator.` : '');
    };
    let visible = true, last = 0;
    const frame = now => {
      if (visible) for (const s of spheres) {
        if (!reduced && !s.drag && now - last < 100) s.yaw += .0025;
        const d = len(s.cur.map((x, i) => x - s.target[i]));
        s.cur = d < .002 || reduced ? s.target.slice() : toward(s.cur, s.target, .12);
        drawSphere(s);
      }
      last = now;
      requestAnimationFrame(frame);
    };
    spheres.forEach(s => {
      s.cv.addEventListener('pointerdown', e => { s.drag = { x: e.clientX, y: e.clientY, yaw: s.yaw, pitch: s.pitch }; s.cv.setPointerCapture(e.pointerId); s.cv.classList.add('grab'); });
      s.cv.addEventListener('pointermove', e => { if (!s.drag) return; s.yaw = s.drag.yaw - (e.clientX - s.drag.x) * .012; s.pitch = Math.max(-1.2, Math.min(1.2, s.drag.pitch + (e.clientY - s.drag.y) * .01)); });
      const end = () => { s.drag = null; s.cv.classList.remove('grab'); };
      s.cv.addEventListener('pointerup', end); s.cv.addEventListener('pointercancel', end);
      s.cv.addEventListener('dblclick', () => { s.yaw = -0.6; s.pitch = .32; });
    });
    if (spheres.length) {
      if ('IntersectionObserver' in window) new IntersectionObserver(es => visible = es[0].isIntersecting).observe(spheres[0].cv.closest('.bloch-row'));
      requestAnimationFrame(frame);
    }

    const draw = () => {
      const st = state(), P = prob(st);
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
      const b = [bloch(st, 0), bloch(st, 1)];
      spheres.forEach(s => { s.target = b[s.q]; });
      b.forEach((v, q) => caption(q, v));
      const ent = len(b[0]) < .98;
      const nz = P.filter(p => p > EPS).length, phase = ops.some(o => 'SZT'.includes(o[0])) && b.some(v => Math.hypot(v[0], v[1]) > .05);
      $('#qExplain').innerHTML = ent ? '<b>Entangled!</b> The two qubits now act as a team: measure one and you instantly know the other. Look at the spheres: each arrow shrinks to the center, because neither qubit has a state of its own. Only the pair does.' :
        nz === 1 ? 'No superposition: this circuit always gives the same answer, just like a regular bit. On the spheres, each arrow points straight up (|0⟩) or down (|1⟩).' :
        phase ? '<b>Phase!</b> S, T and Z turn the arrow around the equator. The chances of each result stay the same, but the phase changes what later gates (like H) will do.' :
        nz === 4 ? '<b>Full superposition:</b> all four answers are equally likely until you measure. Both arrows lie on the equator.' :
        '<b>Superposition:</b> a qubit holds more than one possibility at once. Its arrow points sideways, between |0⟩ and |1⟩. Measuring picks one at random.';
    };
    $$('[data-gate]').forEach(b => b.addEventListener('click', () => { if (ops.length >= 12) return; const [g, q] = b.dataset.gate.split(':'); ops.push([g, +q]); shots = null; draw(); }));
    $('#qRun').addEventListener('click', () => { const P = prob(state()); shots = [0, 0, 0, 0]; for (let i = 0; i < 100; i++) { let r = Math.random(), j = 0; while (j < 3 && r > P[j]) { r -= P[j]; j++; } shots[j]++; } draw(); });
    $('#qUndo').addEventListener('click', () => { ops.pop(); shots = null; draw(); });
    $('#qReset').addEventListener('click', () => { ops = []; shots = null; draw(); });
    $$('[data-preset]').forEach(b => b.addEventListener('click', () => { ops = { super: [['H', 0]], bell: [['H', 0], ['CX', 0]], flip: [['X', 0], ['X', 1]], phase: [['H', 0], ['S', 0], ['H', 1], ['T', 1]] }[b.dataset.preset].map(o => o.slice()); shots = null; draw(); }));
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
      const subject = `Quantum-AI Innovators Lab: ${f.topic}`;
      const body = `Name: ${f.name}\nEmail: ${f.email}\nI am a: ${f.role}\nTopic: ${f.topic}\n\n${f.message}`;
      location.href = `mailto:${LAB_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $('#formNote').hidden = false;
    });
  }
})();
