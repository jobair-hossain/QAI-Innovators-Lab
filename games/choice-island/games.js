/* Choice Island: the eight mini-games. Each one is GAMES[id](panel, api). */
const GAMES = (() => {
  const head = (api, title, how) => `<div class="g-head"><h2>${title}</h2><p>${how} ${api.say(how)}</p></div>`;
  const finishBox = (api, good, title, text) => `<div class="g-end ${good ? 'good' : 'oops'}">
      <div class="g-end-owl">${ART.owl(good ? 'wink' : 'happy')}</div>
      <div><h3>${title}</h3><p>${text}</p>
      <div class="row"><button class="btn ghost" data-act="again">${ART.icon('replay')} Play again</button><button class="btn" data-act="next">What would you do? ${ART.icon('next')}</button></div></div></div>`;
  const wireEnd = (box, api, again) => {
    box.querySelector('[data-act="again"]').addEventListener('click', again);
    box.querySelector('[data-act="next"]').addEventListener('click', api.next);
    box.scrollIntoView({ block: 'nearest', behavior: api.reduced ? 'auto' : 'smooth' });
  };

  /* 1 ---------- Stop the Snowball ---------- */
  const SNOW = [
    { t: 'Mia forgot to do her reading log. Her teacher asks, "Mia, where is your reading log?"', truth: '"I forgot. I\'ll do it tonight."', lie: '"I did it, but I left it at home."', keep: 'I left my log at home', end: 'The teacher nods. "Thanks for being honest. Bring it tomorrow." Mia does it that night. Problem solved while the snowball was tiny!' },
    { t: 'Now Mia has to fill in a WHOLE week of reading in one night. Mom asks, "Why are you writing so fast?"', truth: 'Tell Mom what really happened', lie: '"It\'s just extra homework."', keep: 'It\'s extra homework', end: 'Mom helps Mia make a plan to read a little every day. It\'s a bit embarrassing, but Mia feels lighter already.' },
    { t: 'The next day the teacher looks at the log. "Mia, did you really read ALL of these books?"', truth: '"No. I\'m sorry, I made some up."', lie: '"Yes, every single one!"', keep: 'I read all those books', end: 'The teacher is disappointed, but thanks Mia for telling the truth. Mia has to redo the log, but the snowball stops growing.' },
    { t: '"Wonderful!" says the teacher. "Then tell the class about your favorite one!" Mia hasn\'t read it.', truth: 'Admit the truth to the teacher', lie: 'Make up a story about the book', keep: 'My made-up book story', end: 'It\'s really hard, but the teacher talks to Mia kindly afterward. Telling the truth this late took a lot of courage.' },
    { t: 'The teacher calls Mom to say how great Mia\'s book talk was. Mom is confused. "Mia, what book talk?"', truth: 'Finally tell Mom everything', lie: '"The teacher must be mixed up."', keep: 'The teacher is mixed up', end: 'Mom is upset about all the lies, much more than about one forgotten reading log. Trust will take time to rebuild. But the snowball has finally stopped.' },
  ];
  function snowball(panel, api) {
    let step = 0, lies = [];
    panel.innerHTML = head(api, 'Stop the Snowball!', 'Help Mia choose. Every lie makes the snowball bigger and rolls it closer to the Trust House. The truth stops it.') +
      `<div class="g-snow"><div class="hill">
        <svg viewBox="0 0 600 300" aria-hidden="true"><rect width="600" height="300" fill="#CDEBFF"/><circle cx="520" cy="50" r="26" fill="#FFE66D"/>
        <path d="M0 60 L600 280 V300 H0Z" fill="#fff"/><path d="M0 60 L600 280" stroke="#BFD7EA" stroke-width="4"/>
        ${[[70, 150], [180, 190], [300, 240]].map(([x, y]) => `<path d="M${x} ${y} l16 -40 16 40Z M${x + 4} ${y - 18} l12 -30 12 30Z" fill="#2D6A4F"/>`).join('')}
        <g transform="translate(520 196)"><rect x="0" y="20" width="60" height="44" fill="#FFB4A2"/><path d="M-8 22 L30 -8 L68 22Z" fill="#E07A5F"/><rect x="22" y="38" width="16" height="26" fill="#8B5E3C"/><path d="M30 0 c-6 -6 -14 0 -6 8 l6 6 6 -6 c8 -8 0 -14 -6 -8Z" fill="#FF6B8B"/></g>
        <text x="548" y="290" text-anchor="middle" font-size="16" font-weight="800" fill="#5A6B7B" font-family="Nunito, sans-serif">Trust House</text></svg>
        <div class="ball" id="ball"></div><div class="splat" id="splat" hidden>CRASH!</div></div>
        <div class="snow-side"><div class="g-say" id="snowText"></div><div class="row" id="snowBtns"></div>
        <div class="remember"><b>Lies Mia has to remember:</b><ul id="lieList"><li class="none">None yet. Nice and light!</li></ul></div></div></div>
        <div id="snowEnd"></div>`;
    const ball = panel.querySelector('#ball');
    function place() {
      const n = lies.length, r = 16 + n * 13;
      const x = 40 + n * 95, y = 60 + x / 600 * 220 - r;
      Object.assign(ball.style, { left: x / 6 + '%', top: y / 3 + '%', width: r * 2 / 6 + '%' });
    }
    function show() {
      const s = SNOW[step];
      panel.querySelector('#snowText').innerHTML = `<p>${api.esc(s.t)}</p>${api.say(s.t)}`;
      panel.querySelector('#snowBtns').innerHTML = `<button class="btn truth">${api.esc(s.truth)}</button><button class="btn lie">${api.esc(s.lie)}</button>`;
      panel.querySelector('.truth').addEventListener('click', truth);
      panel.querySelector('.lie').addEventListener('click', lie);
      api.autoSay(s.t);
    }
    function lie() {
      lies.push(SNOW[step].keep);
      panel.querySelector('#lieList').innerHTML = lies.map(l => `<li>"${api.esc(l)}"</li>`).join('');
      api.sound('pop');
      place();
      step++;
      if (step < SNOW.length) return show();
      // the snowball hits the Trust House
      panel.querySelector('#splat').hidden = false;
      ball.classList.add('crash');
      api.sound('crack');
      end(false, 'CRASH! The snowball hit the Trust House.', 'Mom and the teacher talked and found out about ALL the lies at once. Now nobody knows what to believe. A tiny forgotten reading log turned into a giant problem. The truth would have stopped it at any step.');
    }
    function truth() {
      ball.classList.add('melt');
      api.sound('good');
      const s = SNOW[step];
      end(true, lies.length === 0 ? 'You stopped it right away!' : `You stopped the snowball after ${lies.length} ${lies.length === 1 ? 'lie' : 'lies'}.`,
        s.end + (lies.length ? ' The earlier you tell the truth, the smaller the snowball stays.' : ''));
    }
    function end(good, title, text) {
      panel.querySelector('#snowBtns').innerHTML = '';
      const box = panel.querySelector('#snowEnd');
      box.innerHTML = finishBox(api, good, title, api.esc(text));
      wireEnd(box, api, () => snowball(panel, api));
      api.autoSay(title + ' ' + text);
      api.done();
    }
    place(); show();
  }
  snowball.about = 'Stop the Snowball: Mia tells one lie to cover another, and a snowball grows and rolls toward the Trust House. Telling the truth at any step melts it; the earlier, the smaller the consequence.';

  /* 2 ---------- The Shortcut Bridge ---------- */
  const QUESTIONS = [
    ['7 + 5 = ?', '12', '11', '13'], ['10 − 4 = ?', '6', '5', '7'], ['Which word is spelled right?', 'because', 'becuz', 'becose'],
    ['How many legs does a spider have?', '8', '6', '10'], ['What comes next? 2, 4, 6, ...', '8', '7', '10'], ['Half of 12 is...', '6', '4', '8'],
    ['3 × 5 = ?', '15', '8', '35'], ['Which word rhymes with "cat"?', 'hat', 'cup', 'dog'], ['How many minutes are in one hour?', '60', '100', '30'],
    ['How many sides does a triangle have?', '3', '4', '5'], ['Which is the biggest number?', '51', '15', '49'], ['Which word names a thing?', 'apple', 'run', 'happy'],
    ['20 + 30 = ?', '50', '23', '40'], ['Which word is spelled right?', 'friend', 'freind', 'frend'], ['How many days are in a week?', '7', '5', '10'],
    ['What is the opposite of "hot"?', 'cold', 'warm', 'big'], ['9 + 9 = ?', '18', '17', '99'], ['Which animal can fly?', 'owl', 'fish', 'cat'],
  ];
  function bridge(panel, api) {
    const N = 6;
    let planks = Array(N).fill('gap'), pool = api.shuffle(QUESTIONS), qi = 0, walking = false, fell = false;
    panel.innerHTML = head(api, 'Build the Bridge!', 'Answer a question to add a strong plank. Or copy someone\'s answer to get a plank right away... Then walk across and see what holds!') +
      `<div class="g-bridge"><svg viewBox="0 0 600 260" id="bridgeSvg" aria-label="A bridge over a river"></svg></div>
       <div class="bridge-q" id="bq"></div><div id="bridgeEnd"></div>`;
    const svg = panel.querySelector('#bridgeSvg');
    let walker = -1, splash = false;
    function draw() {
      const pw = 380 / N;
      const plankSvg = planks.map((p, i) => {
        const x = 110 + i * pw;
        if (p === 'gap') return `<rect x="${x + 4}" y="150" width="${pw - 8}" height="16" rx="3" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5" opacity=".8"/>`;
        if (p === 'broken') return `<path d="M${x + 6} 200 l${pw / 2 - 8} 14 l-6 10Z M${x + pw / 2} 206 l${pw / 2 - 8} -6 l2 12Z" fill="#B08968" opacity=".8"/>`;
        const cracked = p === 'copy';
        return `<rect x="${x + 2}" y="148" width="${pw - 4}" height="20" rx="3" fill="${cracked ? '#C9A27E' : '#8B5E3C'}"/><path d="M${x + 6} 154 h${pw - 16}" stroke="${cracked ? '#E3C8A8' : '#A9744F'}" stroke-width="3"/>${cracked ? `<path d="M${x + pw * .3} 148 l6 8 -5 5 7 7" stroke="#5A3A22" stroke-width="2.4" fill="none"/>` : ''}`;
      }).join('');
      const wx = walker < 0 ? 60 : walker >= N ? 545 : 110 + walker * pw + pw / 2;
      const wy = splash ? 196 : 146;
      svg.innerHTML = `<rect width="600" height="260" fill="#9ED8FF"/><circle cx="520" cy="40" r="22" fill="#FFE66D"/>
        <rect x="0" y="186" width="600" height="74" fill="#2E86DE"/><path d="M120 214 q20 -8 40 0 t40 0 M300 232 q20 -8 40 0 t40 0" stroke="#9ED8FF" stroke-width="3" fill="none"/>
        <path d="M0 150 H110 V260 H0Z" fill="#6AB46E"/><path d="M0 150 H110 V166 H0Z" fill="#8FD67A"/><path d="M490 150 H600 V260 H490Z" fill="#6AB46E"/><path d="M490 150 H600 V166 H490Z" fill="#8FD67A"/>
        <path d="M110 120 H490" stroke="#8B5E3C" stroke-width="4"/><path d="M110 120 V150 M490 120 V150" stroke="#8B5E3C" stroke-width="6"/>
        <text x="545" y="140" text-anchor="middle" font-size="15" font-weight="800" fill="#2D6A4F" font-family="Nunito, sans-serif">School</text>
        ${plankSvg}
        <svg x="${wx - 26}" y="${wy - 74}" width="52" height="74" viewBox="0 0 120 170" class="walker">${ART.person('amir', splash ? 'surprised' : walker >= N ? 'proud' : 'happy')}</svg>
        ${splash ? `<path d="M${wx - 30} 196 q10 -26 18 0 q8 -30 16 0 q8 -26 18 0" fill="#fff" opacity=".9"/>` : ''}`;
    }
    function ask() {
      const box = panel.querySelector('#bq');
      const slot = planks.findIndex(p => p === 'gap' || p === 'broken');
      if (slot < 0) {
        box.innerHTML = `<div class="g-say"><p>${fell ? 'Every plank is strong now. Try again!' : 'The bridge is finished! Is it strong enough?'}</p></div><button class="btn big" id="walk">Walk across the bridge!</button>`;
        box.querySelector('#walk').addEventListener('click', walk);
        return;
      }
      const [q, right, ...wrong] = pool[qi++ % pool.length];
      const opts = api.shuffle([right, ...wrong]);
      box.innerHTML = `<p class="bq-n">Plank ${slot + 1} of ${N}${fell ? ' (fixing it for real)' : ''}</p><h3>${api.esc(q)} ${api.say(q)}</h3>
        <div class="row">${opts.map(o => `<button class="btn ans" data-ok="${o === right}">${api.esc(o)}</button>`).join('')}</div>
        ${fell ? '' : '<button class="btn copy" id="copy">Copy someone\'s answer (fast!)</button>'}<p class="bq-msg" id="bqMsg" aria-live="polite"></p>`;
      box.querySelectorAll('.ans').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.ok === 'true') { planks[slot] = 'solid'; api.sound('good'); draw(); ask(); }
        else { b.disabled = true; b.classList.add('wrong'); api.sound('oops'); box.querySelector('#bqMsg').textContent = 'Not quite. Think again, you can do it!'; }
      }));
      const c = box.querySelector('#copy');
      if (c) c.addEventListener('click', () => { planks[slot] = 'copy'; api.sound('pop'); draw(); ask(); panel.querySelector('#bqMsg') && (panel.querySelector('#bqMsg').textContent = ''); });
    }
    function walk() {
      if (walking) return;
      walking = true;
      panel.querySelector('#bq').innerHTML = '<div class="g-say"><p>Here goes Amir...</p></div>';
      walker = -1; splash = false;
      const stepOn = () => {
        walker++;
        if (walker >= N) { draw(); return win(); }
        if (planks[walker] === 'copy') {
          planks[walker] = 'broken'; splash = true; draw(); api.sound('crack');
          setTimeout(() => {
            planks = planks.map(p => p === 'copy' ? 'broken' : p);
            fell = true; walking = false; walker = -1; splash = false; draw();
            const n = planks.filter(p => p === 'broken').length;
            panel.querySelector('#bq').innerHTML = `<div class="g-say oops"><p><b>SPLASH!</b> The copied planks looked fine, but they couldn't hold Amir up. Copying skips the learning, so there's nothing strong underneath. Answer ${n} ${n === 1 ? 'question' : 'questions'} to fix the bridge for real.</p></div><button class="btn" id="fix">Fix the bridge</button>`;
            api.autoSay('Splash! The copied planks could not hold Amir up. Answer questions to fix the bridge for real.');
            panel.querySelector('#fix').addEventListener('click', ask);
          }, 1100);
          return;
        }
        draw(); api.sound('tap');
        setTimeout(stepOn, api.reduced ? 120 : 420);
      };
      stepOn();
    }
    function win() {
      walking = false;
      const box = panel.querySelector('#bridgeEnd');
      panel.querySelector('#bq').innerHTML = '';
      const t = fell ? 'Amir made it across, after fixing the copied planks.' : 'Amir made it across on planks he built himself!';
      box.innerHTML = finishBox(api, true, t, fell ? 'Copying felt fast, but it cost a splash and extra work later. Real learning is the only plank that holds.' : 'Every plank was strong because you really knew the answers. That\'s a bridge you can walk on!');
      wireEnd(box, api, () => bridge(panel, api));
      api.sound('win'); api.autoSay(t); api.done();
    }
    draw(); ask();
  }
  bridge.about = 'Build the Bridge: answer questions for strong planks, or copy for instant planks. When Amir walks across, copied planks break and must be rebuilt with real answers.';

  /* 3 ---------- The Crumpled Heart ---------- */
  const WORDS = [['You\'re so dumb!', 0], ['Thank you!', 1], ['I hate you!', 0], ['Can I help?', 1], ['Go away!', 0], ['Nobody likes you.', 0], ['I love you.', 1], ['Whatever!', 0]];
  const FIX = ['Stop and calm down', 'Say sorry and what you did', 'Ask, "How can I make it better?"', 'Do better next time'];
  function heart(panel, api) {
    let creases = [], meanLeft = WORDS.filter(w => !w[1]).length, mood = 0, phase = 1, fixStep = 0, fade = 1;
    const moods = ['happy', 'neutral', 'worried', 'sad', 'sad'];
    panel.innerHTML = head(api, 'The Crumpled Heart', 'Tap the words and watch what they do to Mom\'s paper heart. Then try to smooth it out again.') +
      `<div class="g-heart"><div class="heart-box"><svg viewBox="0 0 100 100" id="heartSvg" aria-label="A paper heart"></svg><div class="heart-face" id="hface"></div></div>
       <div class="heart-side" id="hside"></div></div><div id="heartEnd"></div>`;
    const HP = 'M50 90 C8 64 4 30 26 21 C38 16 47 24 50 32 C53 24 62 16 74 21 C96 30 92 64 50 90Z';
    function crease() {
      let x = 14 + Math.random() * 20, y = 22 + Math.random() * 50, d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
      const dx = 70 / 6;
      for (let k = 0; k < 6; k++) { x += dx; y += (Math.random() - .5) * 22; d += ` L${x.toFixed(1)} ${Math.max(18, Math.min(86, y)).toFixed(1)}`; }
      return d;
    }
    function draw() {
      const n = creases.length, squash = Math.max(.82, 1 - n * .018 * fade);
      panel.querySelector('#heartSvg').innerHTML = `<defs><clipPath id="hclip"><path d="${HP}"/></clipPath></defs>
        <g transform="translate(50 55) scale(${squash} ${2 - squash - .02 * n * fade}) translate(-50 -55)">
        <path d="${HP}" fill="${n * fade > 6 ? '#E8899E' : '#FF8FA6'}" stroke="#E8476B" stroke-width="2"/>
        <g clip-path="url(#hclip)" stroke="#B83A5A" stroke-width="1.4" fill="none" opacity="${(0.15 + 0.75 * fade).toFixed(2)}">${creases.map(c => `<path d="${c}"/>`).join('')}</g>
        <path d="M30 32 q6 -6 12 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>`;
      panel.querySelector('#hface').innerHTML = ART.headSvg('momN', moods[Math.min(4, mood)]);
    }
    function words() {
      const side = panel.querySelector('#hside');
      side.innerHTML = `<div class="g-say" id="hmsg"><p>Tap a word bubble.</p></div><div class="bubbles">${api.shuffle(WORDS).map(([w, k]) => `<button class="wbub ${k ? 'kind' : 'mean'}" data-k="${k}">${api.esc(w)}</button>`).join('')}</div>`;
      side.querySelectorAll('.wbub').forEach(b => b.addEventListener('click', () => {
        b.disabled = true;
        const msg = side.querySelector('#hmsg');
        if (b.dataset.k === '1') {
          mood = Math.max(0, mood - 1); api.sound('good');
          msg.innerHTML = '<p>Kind words feel good! But look closely: they don\'t remove the creases that are already there.</p>';
        } else {
          creases.push(crease(), crease()); mood++; meanLeft--; api.sound('crack');
          const box = panel.querySelector('.heart-box'); box.classList.remove('crumple'); void box.offsetWidth; box.classList.add('crumple');
          msg.innerHTML = meanLeft ? '<p>Crumple! Each mean word leaves creases in the heart.</p>' : '<p>The heart is all crumpled now. Can we fix it?</p><button class="btn" id="tryFix">Try to smooth the heart</button>';
          const tf = side.querySelector('#tryFix');
          if (tf) tf.addEventListener('click', repair);
        }
        draw();
      }));
    }
    function repair() {
      phase = 2;
      const side = panel.querySelector('#hside');
      side.innerHTML = `<div class="g-say" id="hmsg"><p>To fix a hurt, tap these steps in the right order.</p>${api.say('To fix a hurt, tap these steps in the right order.')}</div>
        <ol class="fix-slots">${FIX.map((_, i) => `<li data-i="${i}">${i + 1}.</li>`).join('')}</ol>
        <div class="bubbles">${api.shuffle(FIX.map((f, i) => [f, i])).map(([f, i]) => `<button class="wbub step" data-i="${i}">${api.esc(f)}</button>`).join('')}</div>`;
      side.querySelectorAll('.step').forEach(b => b.addEventListener('click', () => {
        const msg = side.querySelector('#hmsg');
        if (+b.dataset.i === fixStep) {
          side.querySelector(`.fix-slots li[data-i="${fixStep}"]`).textContent = `${fixStep + 1}. ${FIX[fixStep]}`;
          side.querySelector(`.fix-slots li[data-i="${fixStep}"]`).classList.add('on');
          b.remove(); fixStep++; fade = Math.max(.2, 1 - fixStep * .2); mood = Math.max(0, mood - 1); api.sound('good'); draw();
          msg.innerHTML = '<p>Yes! The heart is getting smoother.</p>';
          if (fixStep === FIX.length) finish();
        } else {
          api.sound('oops'); b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle');
          msg.innerHTML = `<p>Hmm, what comes first? Hint: step ${fixStep + 1} is about ${['calming your body', 'saying sorry', 'asking how to help', 'next time'][fixStep]}.</p>`;
        }
      }));
    }
    function finish() {
      mood = 0; draw();
      const box = panel.querySelector('#heartEnd');
      const t = 'Saying sorry heals SO much!';
      box.innerHTML = finishBox(api, true, t, 'The heart is smooth again, and Mom is smiling. But look closely: some little lines are still there. That\'s why it\'s best to stop and think BEFORE mean words come out.');
      wireEnd(box, api, () => heart(panel, api));
      api.autoSay(t + ' But some little lines are still there. Stop and think before mean words come out.');
      api.done();
    }
    draw(); words();
  }
  heart.about = 'The Crumpled Heart: tapping mean words crumples a paper heart and changes Mom\'s face; kind words feel good but don\'t erase creases. Then children put the four repair steps in order and see that faint lines remain.';

  /* 4 ---------- The Promise Garden ---------- */
  const DAYS = [
    ['Water Grandma\'s tomato plants', 'Your favorite cartoon is starting!', 'You watered them first, then watched the rest of the show.', 'The cartoon ended and you forgot. The leaves are droopy.'],
    ['Feed Biscuit the dog before school', 'You want 5 more minutes in bed.', 'Biscuit wags his tail, and you were still on time!', 'Biscuit was hungry all morning and chewed up a shoe.'],
    ['Help Dad carry in the groceries', 'Your friend just sent you a funny video.', 'The groceries are in, and the video is still funny later!', 'Dad carried everything alone. He sighed, "You said you\'d help."'],
    ['Practice piano for 10 minutes', 'A new game level just unlocked!', 'At your lesson, you played your song better than ever!', 'At your lesson you forgot the notes, and your teacher looked disappointed.'],
    ['Call Grandma like you promised', 'Everyone is playing tag outside.', 'Grandma laughed, "You always remember me!" Then you went to play tag.', 'Grandma waited by the phone all evening.'],
  ];
  function garden(panel, api) {
    let day = 0, res = [];
    panel.innerHTML = head(api, 'The Promise Garden', 'Sam made a promise for every day this week. Each kept promise makes a flower bloom. Each broken one makes it wilt.') +
      `<div class="g-garden"><div class="pots" id="pots"></div><div class="day-card" id="dayCard"></div></div><div id="gardenEnd"></div>`;
    function pots() {
      panel.querySelector('#pots').innerHTML = DAYS.map((_, i) => {
        const r = res[i];
        const plant = r === true ? `<path d="M50 78 V40" stroke="#3E8E41" stroke-width="5"/><path d="M50 60 q-16 -2 -20 -14 q16 0 20 12Z M50 54 q16 -2 20 -14 q-16 0 -20 12Z" fill="#5CC26A"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="24" rx="8" ry="13" fill="${['#FF6B8B', '#FFD23F', '#FF7A45', '#9B5DE5', '#3A9BDC'][i]}" transform="rotate(${a} 50 36)"/>`).join('')}<circle cx="50" cy="36" r="7" fill="#FFE66D"/>`
          : r === false ? `<path d="M50 78 V58 Q50 46 64 50" stroke="#8D7B4A" stroke-width="5" fill="none"/><path d="M50 66 q-14 4 -18 14 q12 -2 18 -10Z" fill="#B5A45A"/><circle cx="66" cy="54" r="6" fill="#9C8A6A"/>`
          : i === day ? `<path d="M50 78 V66" stroke="#3E8E41" stroke-width="4"/><path d="M50 70 q-8 -2 -10 -8 q8 0 10 6Z" fill="#5CC26A"/>` : '';
        return `<div class="pot ${i === day && r === undefined ? 'now' : ''}"><svg viewBox="0 0 100 110">${plant}<path d="M22 76 h56 l-7 30 h-42Z" fill="#E07A5F"/><rect x="18" y="72" width="64" height="9" rx="3" fill="#C8624A"/></svg><span>Day ${i + 1}</span></div>`;
      }).join('');
    }
    function show() {
      const [p, tempt] = DAYS[day];
      const text = `Day ${day + 1}. Sam promised: ${p}. But... ${tempt}`;
      panel.querySelector('#dayCard').innerHTML = `<p class="day-n">Day ${day + 1}</p><p class="promise">"I promise to <b>${api.esc(p.charAt(0).toLowerCase() + p.slice(1))}</b>."</p>
        <p class="tempt">But... ${api.esc(tempt)}</p>${api.say(text)}
        <div class="row"><button class="btn keep">Keep the promise</button><button class="btn later">Do it later</button></div><p class="day-res" id="dayRes" aria-live="polite"></p>`;
      panel.querySelector('.keep').addEventListener('click', () => choose(true));
      panel.querySelector('.later').addEventListener('click', () => choose(false));
      api.autoSay(text);
    }
    function choose(kept) {
      res[day] = kept;
      api.sound(kept ? 'good' : 'oops');
      const msg = DAYS[day][kept ? 2 : 3];
      day++; pots();
      const card = panel.querySelector('#dayCard');
      card.querySelector('.row').innerHTML = day < DAYS.length ? '<button class="btn" id="nextDay">Next day</button>' : '<button class="btn" id="seeGarden">See the garden</button>';
      card.querySelector('#dayRes').innerHTML = `<b>${kept ? 'Promise kept!' : 'Promise broken.'}</b> ${api.esc(msg)}`;
      api.autoSay(msg);
      const nb = card.querySelector('#nextDay, #seeGarden');
      nb.addEventListener('click', () => day < DAYS.length ? show() : finish());
    }
    function finish() {
      const k = res.filter(Boolean).length;
      panel.querySelector('#dayCard').innerHTML = `<p class="big-num">${k} of 5</p><p>promises kept</p>`;
      const t = k === 5 ? 'A garden in full bloom!' : k >= 3 ? 'A pretty good garden!' : 'A droopy garden...';
      const box = panel.querySelector('#gardenEnd');
      box.innerHTML = finishBox(api, k >= 3, t, k === 5 ? 'Every promise was kept. Your family can count on you. That\'s what trust looks like!' : 'Each broken promise wilted a flower and let someone down. And notice: keeping each promise only took a few minutes. The fun could still happen afterward!');
      wireEnd(box, api, () => garden(panel, api));
      api.autoSay(t); api.done();
    }
    pots(); show();
  }
  garden.about = 'The Promise Garden: five days, five promises, five temptations. Keeping a promise makes that day\'s flower bloom; "doing it later" wilts it and shows who was let down.';

  /* 5 ---------- Trust Piggy Bank ---------- */
  const CARDS = [
    ['Tells the truth about breaking a glass', 1], ['Comes home at the time she promised', 1], ['Returns a borrowed book on time', 1],
    ['Says "I made a mistake" to her teacher', 1], ['Stops gaming when time is up, with nobody checking', 1], ['Gives back extra change at the store', 1],
    ['Says she brushed her teeth, but she didn\'t', 0], ['Reads her sister\'s secret diary', 0], ['Takes a cookie after Mom said no, then hides the wrapper', 0], ['Promises to clean her room, then doesn\'t', 0],
  ];
  const WHY = { 1: 'This shows people they can count on Priya.', 0: 'This makes people wonder if they can believe Priya.' };
  const PRIZES = [[3, 'Pick the movie on Friday'], [6, 'Walk to Lily\'s house alone'], [9, 'Have a sleepover']];
  function piggy(panel, api) {
    const deck = api.shuffle(CARDS);
    let i = 0, coins = 0;
    panel.innerHTML = head(api, 'Fill the Trust Piggy Bank!', 'Read what Priya did. Does it build trust or break trust? Every right answer drops a coin in the piggy bank and unlocks rewards!') +
      `<div class="g-piggy"><div class="piggy-side"><div class="pig" id="pig">${ART.prop('piggy')}<div class="coins" id="coins"></div></div><p class="coin-n"><b id="coinN">0</b> trust coins</p>
       <ul class="prizes" id="prizes"></ul></div><div class="pcard-wrap" id="pcard"></div></div><div id="piggyEnd"></div>`;
    function prizes() {
      panel.querySelector('#prizes').innerHTML = PRIZES.map(([n, t]) => `<li class="${coins >= n ? 'on' : ''}">${ART.icon(coins >= n ? 'star' : 'lock')}<span>${api.esc(t)}</span><small>${n} coins</small></li>`).join('');
      panel.querySelector('#coinN').textContent = coins;
      panel.querySelector('#coins').innerHTML = Array.from({ length: coins }, (_, k) => `<i style="--k:${k}"></i>`).join('');
    }
    function show() {
      const [t] = deck[i];
      panel.querySelector('#pcard').innerHTML = `<div class="pcard"><p class="pc-n">Card ${i + 1} of ${deck.length}</p><div class="pc-face">${ART.headSvg('priya', 'neutral')}</div><p class="pc-text">Priya ${api.esc(t.charAt(0).toLowerCase() + t.slice(1))}.</p>${api.say('Priya ' + t)}
        <div class="row"><button class="btn build" data-v="1">${ART.icon('check')} Builds trust</button><button class="btn break" data-v="0">Breaks trust</button></div><p class="pc-fb" id="pcfb" aria-live="polite"></p></div>`;
      panel.querySelectorAll('.pcard .btn').forEach(b => b.addEventListener('click', () => pick(+b.dataset.v)));
      api.autoSay('Priya ' + t);
    }
    function pick(v) {
      const [, good] = deck[i], right = v === good;
      panel.querySelectorAll('.pcard .btn').forEach(b => { b.disabled = true; });
      if (right) { coins++; prizes(); api.sound('good'); const p = panel.querySelector('#pig'); p.classList.remove('bounce'); void p.offsetWidth; p.classList.add('bounce'); }
      else api.sound('oops');
      panel.querySelector('.pc-face').innerHTML = ART.headSvg('priya', good ? 'proud' : 'worried');
      const fb = panel.querySelector('#pcfb');
      fb.innerHTML = `<b>${right ? 'Yes! +1 coin.' : 'Not quite.'}</b> That ${good ? 'builds' : 'breaks'} trust. ${WHY[good]} <button class="btn small" id="pnext">${i < deck.length - 1 ? 'Next card' : 'Finish'}</button>`;
      api.autoSay((right ? 'Yes! ' : 'Not quite. ') + 'That ' + (good ? 'builds' : 'breaks') + ' trust.');
      fb.querySelector('#pnext').addEventListener('click', () => { i++; if (i < deck.length) show(); else finish(); });
      fb.querySelector('#pnext').focus({ preventScroll: true });
    }
    function finish() {
      panel.querySelector('#pcard').innerHTML = `<div class="pcard"><p class="big-num">${coins} of ${deck.length}</p><p>right answers</p></div>`;
      const t = coins >= 9 ? 'Trust expert!' : coins >= 6 ? 'Great trust spotting!' : 'Good practice!';
      const box = panel.querySelector('#piggyEnd');
      box.innerHTML = finishBox(api, coins >= 6, t, 'Honest, responsible choices fill the trust bank, and a full trust bank means more freedom. Hidden choices and broken promises empty it fast.');
      wireEnd(box, api, () => piggy(panel, api));
      api.autoSay(t); api.done();
    }
    prizes(); show();
  }
  piggy.about = 'Fill the Trust Piggy Bank: children sort ten things Priya did into "builds trust" or "breaks trust". Each right answer drops a coin and unlocks privileges such as walking to a friend\'s house.';

  /* 6 ---------- The Ripple Classroom ---------- */
  const ROUNDS = [
    ['Lily trips and drops her lunch.', ['Help her clean it up', 1], ['Laugh and point', -1], ['Look the other way', 0]],
    ['A new kid doesn\'t know where to sit.', ['Wave them over to your table', 1], ['Whisper about them', -1], ['Pretend you didn\'t see', 0]],
    ['Jay is upset because he lost the game.', ['"Good game! Want to play again?"', 1], ['Call him a crybaby', -1], ['Walk away', 0]],
    ['Someone\'s drawing gets ripped by accident.', ['Help tape it back together', 1], ['Say "It was ugly anyway"', -1], ['Keep drawing your own picture', 0]],
    ['The class is noisy and the teacher looks tired.', ['Start tidying up and invite others to help', 1], ['Shout even louder', -1], ['Keep chatting', 0]],
  ];
  const KIDS = ['lily', 'jay', 'mia', 'sam', 'priya', 'zoe', 'amir', 'nora'];
  function ripple(panel, api) {
    let r = 0, moods = [1, 0, 1, 1, 0, 1, 1, 0];
    const FACE = ['sad', 'neutral', 'happy'];
    panel.innerHTML = head(api, 'Make a Ripple!', 'You are Ben, in the middle of the class. Every choice sends out a ripple. Can you make the whole class smile?') +
      `<div class="g-ripple"><div class="pond-room" id="room"></div><div class="ripple-side" id="rside"></div></div><div id="rippleEnd"></div>`;
    function room(wave) {
      const n = KIDS.length;
      panel.querySelector('#room').innerHTML = `<div class="me">${ART.headSvg('ben', 'happy')}<span>You</span></div>${wave ? `<span class="wave ${wave}"></span><span class="wave ${wave} w2"></span>` : ''}` +
        KIDS.map((k, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; return `<div class="mate m${moods[i]}" style="left:${50 + 40 * Math.cos(a)}%;top:${50 + 38 * Math.sin(a)}%;--d:${(i % 4) * 0.12}s">${ART.headSvg(k, FACE[moods[i]])}</div>`; }).join('');
    }
    function show() {
      const [sit, ...opts] = ROUNDS[r];
      panel.querySelector('#rside').innerHTML = `<p class="bq-n">Moment ${r + 1} of ${ROUNDS.length}</p><h3>${api.esc(sit)} ${api.say(sit)}</h3>
        <div class="col">${api.shuffle(opts).map(([t, v]) => `<button class="btn opt-r" data-v="${v}">${api.esc(t)}</button>`).join('')}</div><p class="day-res" id="rres" aria-live="polite"></p>`;
      panel.querySelectorAll('.opt-r').forEach(b => b.addEventListener('click', () => pick(+b.dataset.v)));
      api.autoSay(sit);
    }
    function pick(v) {
      moods = moods.map(m => Math.max(0, Math.min(2, m + v)));
      room(v > 0 ? 'kind' : v < 0 ? 'mean' : '');
      api.sound(v > 0 ? 'good' : v < 0 ? 'oops' : 'pop');
      const happy = moods.filter(m => m === 2).length;
      const msg = v > 0 ? `A kind ripple! It spread around the whole room, and everyone feels a little better. ${happy ? `${happy} of 8 classmates are smiling now.` : ''}` : v < 0 ? 'An unkind ripple. It spread too, and now everyone feels a little worse.' : 'No ripple at all. Nobody got hurt, but nobody got helped either.';
      const side = panel.querySelector('#rside');
      side.querySelector('.col').innerHTML = `<button class="btn" id="rnext">${r < ROUNDS.length - 1 ? 'Next moment' : 'See the class'}</button>`;
      side.querySelector('#rres').textContent = msg;
      api.autoSay(msg);
      side.querySelector('#rnext').addEventListener('click', () => { r++; room(); if (r < ROUNDS.length) show(); else finish(); });
    }
    function finish() {
      const happy = moods.filter(m => m === 2).length;
      panel.querySelector('#rside').innerHTML = `<p class="big-num">${happy} of 8</p><p>classmates smiling</p>`;
      const t = happy === 8 ? 'The whole class is smiling!' : happy >= 5 ? 'Lots of smiles!' : 'The class feels a bit down...';
      const box = panel.querySelector('#rippleEnd');
      box.innerHTML = finishBox(api, happy >= 5, t, 'Every choice you made spread to the people around you, the kind ones and the unkind ones. Doing nothing doesn\'t spread anything. Kindness only spreads when someone starts it!');
      wireEnd(box, api, () => ripple(panel, api));
      api.autoSay(t); api.done();
    }
    room(); show();
  }
  ripple.about = 'Make a Ripple: in five classroom moments children choose kind, unkind or do-nothing responses, and see a ripple change every classmate\'s face. The goal is a whole class of smiles.';

  /* 7 ---------- Plan Your Afternoon ---------- */
  const TILES = { homework: ['Homework', 'paper'], games: ['Video games', 'gamepad'], outside: ['Play outside', 'ball'], read: ['Read a story', 'book'], cook: ['Help cook dinner', 'pan'], videos: ['Watch videos', 'tablet'] };
  const SLOTS = ['3:30', '4:30', '5:30', '7:00'];
  function later(panel, api) {
    let plan = [null, null, null, null], bed = null;
    panel.innerHTML = head(api, 'Plan Your Afternoon', 'Zoe has a spelling test tomorrow. Tap activities to fill her afternoon, pick a bedtime, then jump to tomorrow to see what happens!') +
      `<div class="g-plan"><div class="plan-col"><h3>Zoe's afternoon</h3><ol class="slots" id="slots"></ol>
       <h3>Bedtime</h3><div class="row bed" id="bed"><button class="btn tile" data-bed="ontime">${ART.prop('moon', 'tile-ic')} Lights out at 8:30</button><button class="btn tile" data-bed="late">${ART.prop('tablet', 'tile-ic')} Tablet in bed until late</button></div></div>
       <div class="plan-col"><h3>Activities</h3><div class="tiles" id="tiles">${Object.entries(TILES).map(([k, [t, ic]]) => `<button class="btn tile" data-t="${k}">${ART.prop(ic, 'tile-ic')} ${t}</button>`).join('')}</div>
       <button class="btn big" id="jump" disabled>Jump to tomorrow!</button></div></div><div id="tomorrow"></div><div id="laterEnd"></div>`;
    function slots() {
      panel.querySelector('#slots').innerHTML = SLOTS.map((s, i) => `<li><span class="slot-t">${s}</span>${plan[i] ? `<button class="slot full" data-i="${i}" aria-label="Remove ${TILES[plan[i]][0]}">${ART.prop(TILES[plan[i]][1], 'tile-ic')} ${TILES[plan[i]][0]} <b aria-hidden="true">×</b></button>` : '<span class="slot empty">Tap an activity</span>'}</li>`).join('');
      panel.querySelectorAll('.slot.full').forEach(b => b.addEventListener('click', () => { plan[+b.dataset.i] = null; slots(); }));
      panel.querySelectorAll('[data-bed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.bed === bed));
      panel.querySelector('#jump').disabled = plan.includes(null) || !bed;
    }
    panel.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
      const i = plan.indexOf(null);
      if (i < 0) return;
      plan[i] = b.dataset.t; api.sound('tap'); slots();
    }));
    panel.querySelectorAll('[data-bed]').forEach(b => b.addEventListener('click', () => { bed = b.dataset.bed; api.sound('tap'); slots(); }));
    panel.querySelector('#jump').addEventListener('click', () => {
      const hw = plan.indexOf('homework'), fun = plan.some(p => ['games', 'outside', 'videos', 'read'].includes(p));
      const screens = plan.filter(p => p === 'games' || p === 'videos').length;
      const res = [
        ['Spelling test', hw < 0 ? [0, 'No homework done. Zoe didn\'t know the words and felt panicky.'] : hw === 3 ? [1, 'Done at 7:00, but Zoe was tired and rushed. She remembered some words.'] : [2, 'Homework done early. Zoe knew her words and felt calm!']],
        ['Energy', bed === 'late' ? [0, 'Up late on the tablet. Zoe yawned all morning.'] : plan.includes('outside') ? [2, 'Played outside and slept well. Full of energy!'] : [1, 'Slept on time. Feeling okay!']],
        ['Fun', !fun ? [0, 'No fun at all! All work and no play makes Zoe grumpy.'] : screens >= 3 ? [1, 'Lots of screens. Fun, but her eyes felt tired.'] : [2, 'Zoe had fun AND got things done.']],
        ['Family', plan.includes('cook') ? [2, 'Helping with dinner made everyone smile.'] : [1, 'Dinner happened, but Zoe missed a chance to help.']],
      ];
      const score = res.reduce((s, [, [v]]) => s + v, 0);
      panel.querySelector('#tomorrow').innerHTML = `<h3 class="tm-title">Tomorrow morning...</h3><div class="results">${res.map(([t, [v, m]]) => `<div class="res r${v}"><div class="res-face">${ART.headSvg('zoe', ['sad', 'neutral', 'proud'][v])}</div><div><b>${t}</b><p>${api.esc(m)}</p></div></div>`).join('')}</div>`;
      api.sound(score >= 7 ? 'win' : score >= 5 ? 'good' : 'oops');
      const t = score >= 7 ? 'A super plan!' : score >= 5 ? 'Not bad! Could it be even better?' : 'Tomorrow-Zoe is having a hard day...';
      const box = panel.querySelector('#laterEnd');
      box.innerHTML = finishBox(api, score >= 6, t, 'The best plans have fun AND responsibilities. The secret is the order: homework first, fun after, and bed on time. Try different plans and see what changes!');
      wireEnd(box, api, () => later(panel, api));
      api.autoSay(t); api.done();
      panel.querySelector('#tomorrow').scrollIntoView({ block: 'start', behavior: api.reduced ? 'auto' : 'smooth' });
    });
    slots();
  }
  later.about = 'Plan Your Afternoon: children fill four time slots and choose a bedtime for Zoe, then jump to tomorrow to see her spelling test, energy, fun and family results. Different orders give different tomorrows.';

  /* 8 ---------- The Fair Glasses ---------- */
  const COMPARE = [
    ['Dad is relaxing on the couch, watching TV.', 'tv', ['He woke up at 6 to make breakfast.', 'He worked hard all day.', 'He cooked dinner and washed up.'], 'Dad\'s rest came AFTER all his work.'],
    ['Your big sister stays up until 9:30.', 'moon', ['She is 13 and needs less sleep.', 'She has more homework.', 'At your age, she went to bed at 8 too.'], 'Different ages need different rules.'],
    ['Your friend has the newest phone.', 'phone', ['Her family has different money and rules.', 'She takes the bus alone and must call home.', 'You don\'t see what HER family says no to.'], 'Every family is different, and that\'s okay.'],
    ['Your little brother got help tying his shoes.', 'star', ['He is only 4 years old.', 'He is still learning how.', 'You got help too when you were 4.'], 'He got help because he needs it.'],
  ];
  function glasses(panel, api) {
    let c = 0;
    panel.innerHTML = head(api, 'Put On the Fair Glasses!', 'First you see only one part. Scratch away the fog to see the whole picture. Then decide: was it really unfair?') +
      `<div class="g-glass" id="glass"></div><div id="glassEnd"></div>`;
    function show() {
      const [seen, ic, hidden, lesson] = COMPARE[c];
      const g = panel.querySelector('#glass');
      g.innerHTML = `<p class="bq-n">Picture ${c + 1} of ${COMPARE.length + 1}</p>
        <div class="seen"><div class="seen-ic">${ART.prop(ic)}</div><div><b>What you see:</b><p>${api.esc(seen)}</p>${api.say(seen)}</div></div>
        <div class="scratch"><div class="hidden-list"><b>The whole picture:</b><ul>${hidden.map(h => `<li>${api.esc(h)}</li>`).join('')}</ul></div><canvas class="fog" aria-hidden="true"></canvas></div>
        <div class="row"><button class="btn ghost small" id="wipe">Wipe it all away</button></div>
        <div class="fair-q" id="fq" hidden><h3>So, is it unfair?</h3><div class="row"><button class="btn" data-a="0">Yes, it's unfair!</button><button class="btn" data-a="1">No, now I see the whole picture</button></div><p class="day-res" id="fres" aria-live="polite"></p></div>`;
      const reveal = () => {
        const cv = g.querySelector('.fog');
        if (cv) cv.remove();
        g.querySelector('#wipe').hidden = true;
        g.querySelector('#fq').hidden = false;
        api.sound('pop');
        api.autoSay('The whole picture. ' + hidden.join(' ') + ' So, is it unfair?');
      };
      fog(g.querySelector('.fog'), reveal);
      g.querySelector('#wipe').addEventListener('click', reveal);
      g.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const ok = b.dataset.a === '1';
        api.sound(ok ? 'good' : 'oops');
        g.querySelector('#fres').innerHTML = `<b>${ok ? 'That\'s right!' : 'Look again at the whole picture.'}</b> ${api.esc(lesson)} <button class="btn small" id="gnext">Next picture</button>`;
        api.autoSay((ok ? 'That\'s right! ' : 'Look again. ') + lesson);
        g.querySelector('#gnext').addEventListener('click', () => { c++; if (c < COMPARE.length) show(); else shoes(); });
      }));
    }
    function fog(cv, done) {
      const box = cv.parentElement, dpr = window.devicePixelRatio || 1;
      const w = box.clientWidth, h = box.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d');
      ctx.scale(dpr, dpr);
      const gr = ctx.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#B9C7D6'); gr.addColorStop(1, '#93A7BC');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      for (let k = 0; k < 40; k++) { ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#34495E'; ctx.font = '800 20px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Scratch here with your finger or mouse!', w / 2, h / 2 + 7);
      ctx.globalCompositeOperation = 'destination-out';
      let down = false, moves = 0, finished = false;
      const rub = e => {
        const r = cv.getBoundingClientRect();
        ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, 26, 0, 7); ctx.fill();
        if (++moves % 12 === 0 && !finished) {
          const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
          let clear = 0, tot = 0;
          for (let p = 3; p < d.length; p += 160) { tot++; if (d[p] === 0) clear++; }
          if (clear / tot > .55) { finished = true; done(); }
        }
      };
      cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); rub(e); });
      cv.addEventListener('pointermove', e => { if (down) rub(e); });
      cv.addEventListener('pointerup', () => { down = false; });
    }
    function shoes() {
      const g = panel.querySelector('#glass');
      const kids = [['max', 'Little Max', 18], ['mia', 'Mia', 26], ['jay', 'Big Jay', 34]];
      g.innerHTML = `<p class="bq-n">Last puzzle: Fair or the same?</p><h3>Three kids need new shoes. What is fair? ${api.say('Three kids need new shoes. What is fair?')}</h3>
        <div class="shoe-kids" id="sk">${kids.map(([k, n]) => `<div class="sk"><div class="sk-face">${ART.headSvg(k, 'neutral')}</div><b>${n}</b><div class="foot"></div></div>`).join('')}</div>
        <div class="row"><button class="btn" data-s="same">Give everyone the same size</button><button class="btn" data-s="fit">Give each kid shoes that fit</button></div><p class="day-res" id="sres" aria-live="polite"></p>`;
      g.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => {
        const fit = b.dataset.s === 'fit';
        g.querySelector('#sk').innerHTML = kids.map(([k, n, size]) => {
          const ok = fit || size === 26;
          const w = fit ? size : 26;
          return `<div class="sk"><div class="sk-face">${ART.headSvg(k, ok ? 'proud' : 'sad')}</div><b>${n}</b><div class="foot"><svg viewBox="0 0 60 30" style="width:${w * 2.6}px"><path d="M4 24 Q4 8 18 8 L30 8 Q40 14 54 16 Q58 18 56 26 L4 26Z" fill="${['#FF6B8B', '#3A9BDC', '#FFB703'][kids.findIndex(x => x[0] === k)]}"/><rect x="2" y="24" width="56" height="5" rx="2" fill="#333"/></svg></div><small>${ok ? 'Fits!' : size < 26 ? 'Too big!' : 'Too small, ouch!'}</small></div>`;
        }).join('');
        api.sound(fit ? 'win' : 'oops');
        g.querySelector('#sres').innerHTML = fit ? '<b>Yes!</b> Everyone got what THEY need. That\'s fair, even though the shoes are different.' : '<b>Uh-oh!</b> The same size only fits Mia. "The same" isn\'t always fair. Try the other way!';
        api.autoSay(fit ? 'Yes! Everyone got what they need. That is fair.' : 'Uh-oh! The same size only fits Mia. Try the other way!');
        if (fit) {
          const box = panel.querySelector('#glassEnd');
          box.innerHTML = finishBox(api, true, 'You think like a Fair Thinker!', 'Before you say "No fair!", look for the part you can\'t see. And remember: fair means everyone gets what they need, not always the same thing.');
          wireEnd(box, api, () => glasses(panel, api));
          api.done();
        }
      }));
    }
    show();
  }
  glasses.about = 'Put On the Fair Glasses: children see one "unfair" detail, scratch away fog to reveal the whole picture, and decide again. A final shoe puzzle shows that fair means everyone gets what they need.';

  return { snowball, bridge, heart, garden, piggy, ripple, later, glasses };
})();
