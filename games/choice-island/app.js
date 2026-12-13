/* Choice Island: map, stories, questions, talk, stars and badges. */
{
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = 'choiceIsland.v1';
  const fresh = () => ({ stars: {}, pledges: {}, sound: true, read: false });
  let state = fresh();
  try { state = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };

  /* ---------- sound effects (made on the fly, no files) ---------- */
  let actx = null;
  function sound(kind) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { good: [523, 659, 784], oops: [392, 311], pop: [740], win: [523, 659, 784, 1047], tap: [520], crack: [180, 120] }[kind] || [440];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.11;
        o.type = kind === 'oops' || kind === 'crack' ? 'triangle' : 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.connect(g).connect(actx.destination);
        o.start(t); o.stop(t + 0.3);
      });
    } catch (e) { /* no audio */ }
  }

  /* ---------- reading aloud ---------- */
  const canSpeak = 'speechSynthesis' in window;
  function speak(text) {
    if (!canSpeak) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.9; u.pitch = 1.05;
      speechSynthesis.speak(u);
    } catch (e) { /* no voice */ }
  }
  const hush = () => { try { canSpeak && speechSynthesis.cancel(); } catch (e) { /* ignore */ } };
  const autoSay = t => { if (state.read) speak(t); };
  const sayBtn = t => canSpeak ? `<button class="say" data-say="${esc(t)}" aria-label="Read this out loud">${ART.icon('speaker')}</button>` : '';
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) speak(b.dataset.say);
  });

  /* ---------- the island's places ---------- */
  const SPOTS = { snowball: [230, 215], bridge: [470, 170], heart: [740, 195], garden: [830, 360], piggy: [650, 430], ripple: [420, 362], later: [205, 430], glasses: [455, 540] };
  const LAND = {
    snowball: '<path d="M6 94 L56 10 L106 94Z" fill="#7E9CC0"/><path d="M56 10 L106 94 H82 Z" fill="#6A87AB"/><path d="M56 10 L40 38 L49 33 L57 42 L65 33 L72 36Z" fill="#fff"/><circle cx="96" cy="80" r="17" fill="#F8FBFF" stroke="#BFD7EA" stroke-width="3"/><path d="M86 74 q6 -6 13 -3" stroke="#fff" stroke-width="4" fill="none"/>',
    bridge: '<path d="M0 66 Q60 52 120 66 V100 H0Z" fill="#4FB3E8"/><path d="M10 80 q20 -6 40 0 t40 0" stroke="#BDE6FF" stroke-width="3" fill="none"/><path d="M8 66 Q60 18 112 66" stroke="#8B5E3C" stroke-width="9" fill="none"/><path d="M8 50 Q60 4 112 50" stroke="#A9744F" stroke-width="4" fill="none"/>' + [20, 36, 52, 68, 84, 100].map(x => `<path d="M${x} ${x < 60 ? 66 - (x - 8) * .9 : 66 - (112 - x) * .9} v-14" stroke="#A9744F" stroke-width="3"/>`).join(''),
    heart: '<rect x="4" y="52" width="34" height="40" fill="#FFF3D6"/><path d="M0 54 L21 34 L42 54Z" fill="#E07A5F"/><rect x="16" y="70" width="10" height="22" fill="#8B5E3C"/><rect x="80" y="56" width="34" height="36" fill="#FFF3D6"/><path d="M76 58 L97 38 L118 58Z" fill="#7B4FD6"/><rect x="92" y="72" width="10" height="20" fill="#8B5E3C"/><path d="M60 80 C30 60 30 32 46 28 C54 26 58 32 60 38 C62 32 66 26 74 28 C90 32 90 60 60 80Z" fill="#FF6B8B"/><path d="M50 40 l8 8 -4 8 8 6" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>',
    garden: '<rect x="0" y="70" width="120" height="26" rx="6" fill="#8B5E3C"/>' + [12, 34, 56, 78, 100].map((x, i) => `<path d="M${x} 72 V40" stroke="#3E8E41" stroke-width="4"/><path d="M${x} 56 q-10 -2 -12 -10 q10 0 12 8Z" fill="#5CC26A"/><circle cx="${x}" cy="36" r="9" fill="${['#FF6B8B', '#FFD23F', '#E63946', '#9B5DE5', '#FF7A45'][i]}"/><circle cx="${x}" cy="36" r="3.5" fill="#FFF3B0"/>`).join(''),
    piggy: `<svg x="10" y="6" width="100" height="90" viewBox="0 0 100 100">${ART.PROPS.piggy}</svg><circle cx="14" cy="86" r="10" fill="#FFD23F" stroke="#E0A800" stroke-width="3"/><circle cx="104" cy="22" r="9" fill="#FFD23F" stroke="#E0A800" stroke-width="3"/>`,
    ripple: '<ellipse cx="60" cy="62" rx="58" ry="30" fill="#2EC4B6"/><ellipse cx="60" cy="62" rx="40" ry="20" fill="none" stroke="#BFF5EE" stroke-width="3"/><ellipse cx="60" cy="62" rx="22" ry="11" fill="none" stroke="#BFF5EE" stroke-width="3"/><circle cx="60" cy="60" r="5" fill="#6B7280"/><path d="M14 46 q6 -18 12 0 M100 44 q6 -18 12 0" stroke="#3E8E41" stroke-width="4" fill="none"/>',
    later: '<rect x="38" y="30" width="44" height="66" fill="#B79CED"/><rect x="38" y="30" width="12" height="66" fill="#9B7FE0"/><path d="M32 32 L60 2 L88 32Z" fill="#7B4FD6"/><circle cx="60" cy="52" r="15" fill="#fff" stroke="#5A3AB0" stroke-width="4"/><path d="M60 52 V43 M60 52 l7 4" stroke="#2B2118" stroke-width="3" stroke-linecap="round"/><rect x="52" y="76" width="16" height="20" rx="8" fill="#5A3AB0"/>',
    glasses: '<rect x="44" y="40" width="32" height="56" fill="#F4A261"/><rect x="44" y="40" width="10" height="56" fill="#E08E4C"/><path d="M38 42 L60 22 L82 42Z" fill="#E85D3A"/><rect x="62" y="12" width="34" height="10" rx="4" fill="#2B2D42" transform="rotate(-18 62 17)"/><g fill="#9EE7FF" stroke="#E85D3A" stroke-width="5"><circle cx="20" cy="74" r="13"/><circle cx="100" cy="74" r="13"/></g><path d="M33 72 h4 M83 72 h4" stroke="#E85D3A" stroke-width="5"/>',
  };
  const landmark = id => `<svg viewBox="0 0 120 100" aria-hidden="true">${LAND[id] || ''}</svg>`;
  const starsOf = id => { const s = state.stars[id] || {}; return ['read', 'play', 'quiz'].filter(k => s[k]).length; };
  const starRow = (n, cls = 'stars') => `<span class="${cls}" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? 'on' : ''}"><path d="M12 2l3 7 7 .6-5.4 4.6 1.7 7L12 17.4 5.7 21.2l1.7-7L2 9.6 9 9z"/></svg>`).join('')}</span>`;

  function renderMap() {
    const order = ADVENTURES.map(a => SPOTS[a.id]);
    const trail = 'M' + order.map(p => p.join(' ')).join(' L');
    const places = ADVENTURES.map(a => {
      const [x, y] = SPOTS[a.id], n = starsOf(a.id);
      return `<a href="#${a.id}" class="spot" aria-label="${esc(a.title)}, ${n} of 3 stars">
        <ellipse cx="${x}" cy="${y + 44}" rx="70" ry="13" fill="#000" opacity=".12"/>
        <svg x="${x - 72}" y="${y - 74}" width="144" height="120" viewBox="0 0 120 100">${LAND[a.id]}</svg>
        <rect x="${x - 112}" y="${y + 46}" width="224" height="44" rx="22" fill="#fff" stroke="${a.color}" stroke-width="5"/>
        <text x="${x}" y="${y + 76}" text-anchor="middle" class="spot-name">${esc(a.title)}</text>
        <g transform="translate(${x - 40} ${y + 94})">${[0, 1, 2].map(i => `<path transform="translate(${i * 28} 0)" d="M12 2l3 7 7 .6-5.4 4.6 1.7 7L12 17.4 5.7 21.2l1.7-7L2 9.6 9 9z" fill="${i < n ? '#FFC93C' : '#fff'}" stroke="#E0A800" stroke-width="1.6"/>`).join('')}</g>
      </a>`;
    }).join('');
    $('#map').innerHTML = `<svg viewBox="0 0 1000 660" class="island" role="group" aria-label="Map of Choice Island with eight places to visit">
      <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4CC3F5"/><stop offset="1" stop-color="#1B8FD8"/></linearGradient>
      <linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD67A"/><stop offset="1" stop-color="#5DB05A"/></linearGradient></defs>
      <rect width="1000" height="660" fill="url(#sea)" rx="28"/>
      ${[[90, 70], [880, 600], [60, 560], [940, 80], [700, 630]].map(([x, y]) => `<path d="M${x} ${y} q12 -10 24 0 t24 0" stroke="#BDE9FF" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M110 340 C80 200 220 80 430 92 C570 100 650 60 790 104 C950 150 975 310 915 440 C860 560 710 640 520 632 C350 626 220 600 140 500 C100 450 118 390 110 340Z" fill="#F6DFA4" />
      <path d="M140 342 C116 214 240 116 432 124 C566 130 650 94 780 134 C920 176 938 318 884 430 C836 534 700 604 522 598 C362 594 244 570 170 482 C136 444 148 390 140 342Z" fill="url(#land)"/>
      <path d="M262 200 C330 214 400 190 455 172 S560 120 600 80" stroke="#4FB3E8" stroke-width="20" fill="none" stroke-linecap="round"/>
      ${[[330, 300], [560, 290], [300, 520], [760, 280], [620, 540], [860, 470], [140, 420]].map(([x, y]) => `<g><rect x="${x - 4}" y="${y}" width="8" height="18" fill="#8B5E3C"/><circle cx="${x}" cy="${y - 4}" r="16" fill="#3E8E41"/><circle cx="${x - 6}" cy="${y - 9}" r="6" fill="#5CC26A"/></g>`).join('')}
      <path d="${trail}" stroke="#FFF7E0" stroke-width="7" fill="none" stroke-dasharray="2 16" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(870 30) rotate(8)"><path d="M0 40 L50 0 L60 12 L14 50Z" fill="#fff"/><circle cx="56" cy="6" r="6" fill="#FF5A4E"/></g>
      ${places}
    </svg>`;
  }

  function renderCards() {
    $('#cards').innerHTML = ADVENTURES.map((a, i) => `<a class="card" href="#${a.id}" style="--c:${a.color};--soft-l:${a.soft}">
      <div class="card-art">${landmark(a.id)}</div>
      <div class="card-body"><p class="card-topic">Adventure ${i + 1} · ${esc(a.topic)}</p><h3>${esc(a.title)}</h3><p>${esc(a.short)}</p>${starRow(starsOf(a.id))}</div>
    </a>`).join('');
  }

  function refreshStars() {
    const total = ADVENTURES.reduce((s, a) => s + starsOf(a.id), 0);
    $('#starCount b').textContent = total;
  }

  /* ---------- stars, badges and the celebration ---------- */
  const hasBadge = id => starsOf(id) === 3;
  function star(id, kind) {
    const s = state.stars[id] = state.stars[id] || {};
    if (s[kind]) return false;
    s[kind] = 1; save(); refreshStars(); markTabs();
    setTimeout(() => sound('win'), 250);
    if (hasBadge(id)) setTimeout(() => celebrate(id), 900);
    return true;
  }

  const medal = (a, earned = true) => `<svg viewBox="0 0 140 170" aria-hidden="true">
    <path d="M44 0 L70 52 L96 0 Z" fill="${earned ? a.color : '#C9CED6'}" opacity=".75"/><path d="M30 0 h28 l18 50 h-28Z M110 0 h-28 l-18 50 h28Z" fill="${earned ? a.color : '#B5BBC5'}"/>
    <circle cx="70" cy="104" r="62" fill="${earned ? '#FFC93C' : '#DDE1E7'}"/><circle cx="70" cy="104" r="52" fill="${earned ? a.soft : '#EEF0F3'}" stroke="${earned ? '#E0A800' : '#C9CED6'}" stroke-width="5"/>
    <svg x="26" y="66" width="88" height="74" viewBox="0 0 120 100" opacity="${earned ? 1 : .35}">${LAND[a.id]}</svg></svg>`;

  let lastFocus = null;
  function celebrate(id) {
    const a = ADVENTURES.find(x => x.id === id);
    lastFocus = document.activeElement;
    $('#celebrateMedal').innerHTML = medal(a);
    $('#celebrateTitle').textContent = `You earned the ${a.badge} badge!`;
    $('#celebrateText').textContent = state.pledges[id] ? `Your promise: "${state.pledges[id]}"` : `You finished "${a.title}". Don't forget to talk about it with a grown-up and make a promise!`;
    $('#celebrate').hidden = false;
    $('#celebrateClose').focus();
    sound('win');
    autoSay(`You earned the ${a.badge} badge!`);
    confetti();
  }
  $('#celebrateClose').addEventListener('click', () => { $('#celebrate').hidden = true; if (lastFocus) lastFocus.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#celebrate').hidden) $('#celebrateClose').click(); });

  function confetti() {
    const cv = $('#confetti');
    if (reduced || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ['#FF5A4E', '#FFC93C', '#3A9BDC', '#3FA34D', '#7B4FD6', '#E8476B'];
    const bits = Array.from({ length: 140 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 6, a: Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)] }));
    const t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.a += .1; ctx.fillStyle = b.c; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); ctx.restore(); });
      if (t - t0 < 3000) requestAnimationFrame(frame); else ctx.clearRect(0, 0, cv.width, cv.height);
    })(t0);
  }

  /* ---------- one adventure ---------- */
  const TABS = [['read', 'Read', 'book'], ['play', 'Play', 'play'], ['quiz', 'Think', 'think'], ['talk', 'Talk', 'talk']];
  let cur = null;

  function openAdventure(a) {
    cur = a;
    const v = $('#view-adventure');
    v.style.setProperty('--c', a.color);
    v.style.setProperty('--soft-l', a.soft);
    const idx = ADVENTURES.indexOf(a), next = ADVENTURES[(idx + 1) % ADVENTURES.length];
    v.innerHTML = `<div class="adv-head band">
        <a class="back" href="#home">${ART.icon('back')} Back to the map</a>
        <div class="adv-top">
          <div class="adv-mark">${landmark(a.id)}</div>
          <div class="adv-name"><p class="adv-place">${esc(a.place)} · ${esc(a.topic)}</p><h1>${esc(a.title)}</h1>${starRow(starsOf(a.id), 'stars big')}</div>
          <div class="ollie-says small"><div class="ollie">${ART.owl()}</div><p class="bubble">${esc(a.hello)} ${sayBtn(a.hello)}</p></div>
        </div>
        <div class="tabs" role="tablist" aria-label="Parts of this adventure">${TABS.map(([k, label, ic], i) => `<button role="tab" class="tab" id="tab-${k}" data-tab="${k}" aria-controls="panel"><span class="tab-n">${i + 1}</span>${ART.icon(ic)}<span>${label}</span><span class="tab-done">${ART.icon('check')}</span></button>`).join('')}</div>
      </div>
      <div class="band adv-body"><div class="panel" id="panel" role="tabpanel" tabindex="-1"></div>
      <a class="next-adv" href="#${next.id}">Next adventure: <b>${esc(next.title)}</b> ${ART.icon('next')}</a></div>`;
    $$('.tab').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab, true)));
    showTab('read');
  }

  function markTabs() {
    if (!cur) return;
    const s = state.stars[cur.id] || {};
    TABS.forEach(([k]) => {
      const b = document.getElementById('tab-' + k);
      if (b) b.classList.toggle('done', k === 'talk' ? !!state.pledges[cur.id] : !!s[k]);
    });
    const big = $('.adv-name .stars');
    if (big) big.outerHTML = starRow(starsOf(cur.id), 'stars big');
  }

  function showTab(k, focus) {
    hush();
    $$('.tab').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === k));
    markTabs();
    const panel = $('#panel');
    panel.className = 'panel panel-' + k;
    if (k === 'read') story(cur, panel);
    if (k === 'play') GAMES[cur.id](panel, gameApi(cur));
    if (k === 'quiz') quiz(cur, panel);
    if (k === 'talk') talk(cur, panel);
    if (focus) { panel.focus({ preventScroll: true }); $('.tabs').scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }); }
  }

  const gameApi = a => ({
    color: a.color, soft: a.soft, sound, say: sayBtn, autoSay, esc, shuffle, reduced,
    done: () => star(a.id, 'play'),
    next: () => showTab('quiz', true),
  });

  /* ---------- story ---------- */
  function story(a, panel) {
    const nodes = a.story.nodes;
    let hist = [];
    function show(id) {
      const n = nodes[id];
      hist.push(id);
      const page = hist.length;
      panel.innerHTML = `<div class="story">
        <div class="pic">${ART.scene(n.s)}<span class="page-no">Page ${page}</span></div>
        <div class="words"><p class="page-text">${esc(n.t)}</p>${sayBtn(n.t)}</div>
        ${n.ch ? `<div class="choices"><p class="q">${esc(n.q)} ${sayBtn(n.q + ' ' + n.ch.map(c => c[0]).join('? Or, ') + '?')}</p><div class="choice-row">${n.ch.map(([l, to]) => `<button class="btn choice" data-to="${to}">${esc(l)}</button>`).join('')}</div></div>` : ''}
        ${n.end ? `<div class="ending ${n.end}">
            <div class="ending-owl">${ART.owl(n.end === 'good' ? 'wink' : 'happy')}</div>
            <div><h3>${n.end === 'good' ? 'Great choice!' : 'Uh-oh! Let\'s think about that.'}</h3>
            <p><b>What happened:</b> ${esc(n.what)}</p>
            <p class="lesson">${esc(a.lesson)}</p>
            <div class="row"><button class="btn ghost" id="otherWay">${ART.icon('replay')} See the other choice</button><button class="btn" id="toPlay">Play the game ${ART.icon('next')}</button></div></div>
          </div>` : ''}
        <div class="pager">
          <button class="btn ghost" id="pgBack" ${page > 1 ? '' : 'disabled'}>${ART.icon('back')} Back</button>
          ${n.n ? `<button class="btn" id="pgNext">Next ${ART.icon('next')}</button>` : ''}
        </div>
      </div>`;
      const nb = panel.querySelector('#pgNext');
      if (nb) nb.addEventListener('click', () => { sound('tap'); show(n.n); });
      panel.querySelector('#pgBack').addEventListener('click', () => { hist.pop(); const prev = hist.pop(); show(prev); });
      panel.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => { sound('pop'); show(b.dataset.to); }));
      if (n.end) {
        sound(n.end === 'good' ? 'good' : 'oops');
        star(a.id, 'read');
        panel.querySelector('#otherWay').addEventListener('click', () => {
          const k = hist.findIndex(h => nodes[h].ch);
          const fork = hist[k];
          const went = hist[k + 1];
          hist = hist.slice(0, k);
          show(fork);
          const other = [...panel.querySelectorAll('.choice')].find(b => b.dataset.to !== went);
          if (other) other.classList.add('hint');
        });
        panel.querySelector('#toPlay').addEventListener('click', () => showTab('play', true));
      }
      autoSay(n.t + (n.ch ? ' ' + n.q : '') + (n.end ? ' What happened: ' + n.what : ''));
      const top = panel.getBoundingClientRect().top;
      if (hist.length > 1 && top < 0) panel.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
    }
    show(a.story.start);
  }

  /* ---------- "What would you do?" ---------- */
  function quiz(a, panel) {
    const qs = a.quiz.map(q => ({ ...q, o: shuffle(q.o) }));
    let i = 0, best = 0;
    function show() {
      const q = qs[i];
      panel.innerHTML = `<div class="quiz">
        <div class="qbar" aria-hidden="true">${qs.map((_, k) => `<span class="${k < i ? 'done' : k === i ? 'now' : ''}"></span>`).join('')}</div>
        <div class="qhead"><div class="qface">${ART.headSvg(q.who, 'worried')}</div>
          <div><p class="qnum">What would you do? · ${i + 1} of ${qs.length}</p><h2 class="qtext">${esc(q.q)}</h2>${sayBtn(q.q + ' ' + q.o.map(o => o[0]).join('. Or, ') + '.')}</div></div>
        <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><span class="opt-mark"></span>${esc(o[0])}</button>`).join('')}</div>
        <div class="fb" id="fb" hidden></div>
      </div>`;
      autoSay(q.q);
      panel.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => pick(+b.dataset.k)));
    }
    function pick(k) {
      const q = qs[i], o = q.o[k], top = q.o.reduce((m, x) => x[1] > m[1] ? x : m);
      if (o[1] === 2) best++;
      panel.querySelectorAll('.opt').forEach((b, j) => {
        b.disabled = true;
        const p = q.o[j][1];
        if (j === k) b.classList.add('picked', 'p' + p);
        else if (p === 2) b.classList.add('best');
      });
      panel.querySelector('.qface').innerHTML = ART.headSvg(q.who, o[1] === 2 ? 'proud' : o[1] === 1 ? 'neutral' : 'sad');
      const title = o[1] === 2 ? 'Great choice!' : o[1] === 1 ? 'Not bad! There\'s an even better one.' : 'Hmm, let\'s think again.';
      const fb = panel.querySelector('#fb');
      fb.hidden = false;
      fb.className = 'fb p' + o[1];
      fb.innerHTML = `<div class="fb-owl">${ART.owl(o[1] === 2 ? 'wink' : 'happy')}</div><div><h3>${title}</h3><p>${esc(o[2])}</p>${o !== top ? `<p class="better">A better choice: <b>${esc(top[0])}</b></p>` : ''}
        <button class="btn" id="qNext">${i < qs.length - 1 ? 'Next question' : 'See how I did'} ${ART.icon('next')}</button></div>`;
      sound(o[1] === 2 ? 'good' : o[1] === 1 ? 'pop' : 'oops');
      autoSay(title + ' ' + o[2]);
      fb.querySelector('#qNext').addEventListener('click', () => { i++; if (i < qs.length) show(); else finish(); });
      fb.querySelector('#qNext').focus({ preventScroll: true });
      fb.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    }
    function finish() {
      const msg = best === qs.length ? 'Wow, you found every best choice!' : best >= qs.length / 2 ? 'Great thinking! You found lots of the best choices.' : 'Good try! Every question helps you practice for real life.';
      panel.innerHTML = `<div class="quiz-done"><div class="ollie big">${ART.owl('wink')}</div>
        <div><h2>${msg}</h2><p class="score"><b>${best}</b> of ${qs.length} best choices</p>
        <p>Real life doesn't come with buttons, but now you've practiced!</p>
        <div class="row"><button class="btn ghost" id="qAgain">${ART.icon('replay')} Try again</button><button class="btn" id="toTalk">Talk together ${ART.icon('next')}</button></div></div></div>`;
      star(a.id, 'quiz');
      autoSay(msg);
      panel.querySelector('#qAgain').addEventListener('click', () => quiz(a, panel));
      panel.querySelector('#toTalk').addEventListener('click', () => showTab('talk', true));
    }
    show();
  }

  /* ---------- talk together ---------- */
  function talk(a, panel) {
    panel.innerHTML = `<div class="talk">
      <div class="talk-intro"><div class="ollie">${ART.owl()}</div><div><h2>Talk together</h2><p>Find a grown-up and talk about these questions. There are no wrong answers!</p></div></div>
      <div class="talk-cards">${a.talk.map((t, i) => `<div class="talk-card"><span class="talk-n">${i + 1}</span><p>${esc(t)}</p>${sayBtn(t)}</div>`).join('')}</div>
      <h2 class="pledge-title">Make a promise</h2>
      <p>Pick the promise you want to try this week.</p>
      <div class="pledges">${a.pledges.map((p, i) => `<button class="pledge" data-i="${i}" aria-pressed="${state.pledges[a.id] === p}">${ART.icon('star')}<span>${esc(p)}</span></button>`).join('')}</div>
      <p class="pledge-note" id="pledgeNote" aria-live="polite">${state.pledges[a.id] ? 'Your promise is saved on your badge page.' : ''}</p>
      <p class="big-idea"><b>Big idea:</b> ${esc(a.lesson)}</p>
    </div>`;
    panel.querySelectorAll('.pledge').forEach(b => b.addEventListener('click', () => {
      state.pledges[a.id] = a.pledges[+b.dataset.i];
      save();
      panel.querySelectorAll('.pledge').forEach(x => x.setAttribute('aria-pressed', x === b));
      panel.querySelector('#pledgeNote').textContent = hasBadge(a.id) ? 'Promise saved on your badge!' : 'Promise saved! Finish Read, Play and Think to earn your badge.';
      sound('good');
      markTabs();
    }));
  }

  /* ---------- badges page ---------- */
  function renderBadges() {
    const stars = ADVENTURES.reduce((s, a) => s + starsOf(a.id), 0);
    const badges = ADVENTURES.filter(a => hasBadge(a.id)).length;
    $('#badgeLead').textContent = badges === 8 ? `Amazing! You collected all ${stars} stars and all 8 badges!` : `You have ${stars} of 24 stars and ${badges} of 8 badges. Finish Read, Play and Think in an adventure to earn its badge.`;
    $('#medals').innerHTML = ADVENTURES.map(a => {
      const e = hasBadge(a.id);
      return `<a class="medal ${e ? 'earned' : ''}" href="#${a.id}" style="--c:${a.color};--soft-l:${a.soft}">
        ${medal(a, e)}<h3>${esc(a.badge)}</h3><p class="medal-sub">${esc(a.title)}</p>${starRow(starsOf(a.id))}
        ${state.pledges[a.id] ? `<p class="medal-pledge">"${esc(state.pledges[a.id])}"</p>` : ''}</a>`;
    }).join('');
  }
  $('#resetBtn').addEventListener('click', () => { $('#resetConfirm').hidden = false; $('#resetBtn').hidden = true; });
  $('#resetNo').addEventListener('click', () => { $('#resetConfirm').hidden = true; $('#resetBtn').hidden = false; });
  $('#resetYes').addEventListener('click', () => {
    const keep = { sound: state.sound, read: state.read };
    state = Object.assign(fresh(), keep); save(); refreshStars(); renderBadges();
    $('#resetConfirm').hidden = true; $('#resetBtn').hidden = false;
  });

  function renderGuide() {
    $('#guideTable').innerHTML = ADVENTURES.map((a, i) => `<div class="guide-row" style="--c:${a.color};--soft-l:${a.soft}">
      <div class="guide-mark">${landmark(a.id)}</div>
      <div><h3>${i + 1}. ${esc(a.title)} <span>${esc(a.topic)}</span></h3><p><b>Big idea:</b> ${esc(a.lesson)}</p>
      <p><b>Game:</b> ${esc(GAMES[a.id].about)}</p><p><b>Talk about:</b> ${a.talk.map(esc).join(' ')}</p></div></div>`).join('');
  }

  /* ---------- top bar ---------- */
  function setTools() {
    const r = $('#readToggle'), s = $('#soundToggle');
    r.setAttribute('aria-pressed', state.read);
    s.setAttribute('aria-pressed', state.sound);
    s.querySelector('[data-icon]').innerHTML = ART.icon(state.sound ? 'speaker' : 'mute');
    r.querySelector('[data-icon]').innerHTML = ART.icon(state.read ? 'speaker' : 'book');
    if (!canSpeak) r.hidden = true;
  }
  $('#readToggle').addEventListener('click', () => { state.read = !state.read; save(); setTools(); if (state.read) speak('Okay! I will read to you.'); else hush(); });
  $('#soundToggle').addEventListener('click', () => { state.sound = !state.sound; save(); setTools(); sound('pop'); });

  /* ---------- pages ---------- */
  const VIEWS = ['home', 'adventure', 'badges', 'grown-ups'];
  function route() {
    hush();
    const h = location.hash.slice(1) || 'home';
    const adv = ADVENTURES.find(a => a.id === h);
    const v = adv ? 'adventure' : VIEWS.includes(h) ? h : 'home';
    VIEWS.forEach(n => { $('#view-' + n).hidden = n !== v; });
    $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === v || (v === 'adventure' && a.dataset.nav === 'home')));
    if (adv) openAdventure(adv); else cur = null;
    if (v === 'home') { renderMap(); renderCards(); }
    if (v === 'badges') renderBadges();
    document.title = adv ? `${adv.title} · Choice Island` : 'Choice Island';
    window.scrollTo(0, 0);
  }

  function start(data) {
    if (data && data.stars) state = Object.assign(fresh(), data);
    $$('[data-icon]').forEach(s => { s.innerHTML = ART.icon(s.dataset.icon); });
    $('#logoOwl').innerHTML = ART.owl();
    $('#heroOwl').innerHTML = ART.owl('wink');
    setTools(); refreshStars(); renderGuide();
    addEventListener('hashchange', route);
    route();
  }
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => state);
  if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start);
  else start(window.claude && window.claude.hot && window.claude.hot.data || {});
}
