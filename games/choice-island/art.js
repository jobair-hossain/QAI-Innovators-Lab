/* Choice Island: drawings. Every picture on the site is drawn here as SVG. */
const ART = (() => {
  // ---------- the cast ----------
  const CAST = {
    leo:     { skin: '#F1C27D', hair: '#4A2C17', style: 'short', shirt: '#FF7A45' },
    ava:     { skin: '#F1C27D', hair: '#4A2C17', style: 'puffs', shirt: '#FFD23F' },
    amir:    { skin: '#C68642', hair: '#1B1B1B', style: 'short', shirt: '#2EC4B6' },
    nora:    { skin: '#FFDBAC', hair: '#E2A65C', style: 'long', shirt: '#FF6B8B' },
    sam:     { skin: '#8D5524', hair: '#1B1B1B', style: 'curly', shirt: '#5CC26A' },
    priya:   { skin: '#C68642', hair: '#2B1B12', style: 'long', shirt: '#FFB703' },
    ben:     { skin: '#FFDBAC', hair: '#B5562F', style: 'short', shirt: '#3A86FF' },
    zoe:     { skin: '#8D5524', hair: '#2B1B12', style: 'bun', shirt: '#F15BB5' },
    mia:     { skin: '#E0AC69', hair: '#1F1A17', style: 'puffs', shirt: '#9B5DE5' },
    lily:    { skin: '#F1C27D', hair: '#6B3E26', style: 'long', shirt: '#00BBF9' },
    jay:     { skin: '#E0AC69', hair: '#1F1A17', style: 'curly', shirt: '#FEE440' },
    max:     { skin: '#FFDBAC', hair: '#E2A65C', style: 'short', shirt: '#4CC9F0' },
    mom:     { adult: 1, skin: '#F1C27D', hair: '#4A2C17', style: 'bun', shirt: '#7B2CBF' },
    momN:    { adult: 1, skin: '#FFDBAC', hair: '#C98A3E', style: 'long', shirt: '#2A9D8F' },
    momP:    { adult: 1, skin: '#C68642', hair: '#2B1B12', style: 'bun', shirt: '#E63946' },
    dad:     { adult: 1, skin: '#C68642', hair: '#1B1B1B', style: 'short', shirt: '#3A86FF', beard: 1 },
    dadM:    { adult: 1, skin: '#E0AC69', hair: '#1F1A17', style: 'short', shirt: '#F77F00', beard: 1 },
    teacher: { adult: 1, skin: '#8D5524', hair: '#2B1B12', style: 'long', shirt: '#2A9D8F', glasses: 1 },
    grandma: { adult: 1, skin: '#8D5524', hair: '#DADADA', style: 'bun', shirt: '#E76F51', glasses: 1 },
    cashier: { adult: 1, skin: '#FFDBAC', hair: '#6B3E26', style: 'short', shirt: '#06D6A0' },
  };

  // ---------- a face ----------
  function face(cx, cy, r, mood) {
    const ex = r * 0.36, ey = cy + r * 0.02, er = r * 0.1, ink = '#2B2118';
    let eyes = `<circle cx="${cx - ex}" cy="${ey}" r="${er}" fill="${ink}"/><circle cx="${cx + ex}" cy="${ey}" r="${er}" fill="${ink}"/>`
      + `<circle cx="${cx - ex + er * .35}" cy="${ey - er * .35}" r="${er * .35}" fill="#fff"/><circle cx="${cx + ex + er * .35}" cy="${ey - er * .35}" r="${er * .35}" fill="#fff"/>`;
    if (mood === 'proud') eyes = `<path d="M${cx - ex - er} ${ey} q${er} ${-er * 1.4} ${er * 2} 0 M${cx + ex - er} ${ey} q${er} ${-er * 1.4} ${er * 2} 0" stroke="${ink}" stroke-width="${r * .07}" fill="none" stroke-linecap="round"/>`;
    const my = cy + r * 0.42, mw = r * 0.32, sw = r * 0.07;
    const brow = (a, b) => `<path d="M${cx - ex - er * 1.5} ${ey - r * .28 + a} L${cx - ex + er * 1.5} ${ey - r * .28 + b} M${cx + ex - er * 1.5} ${ey - r * .28 + b} L${cx + ex + er * 1.5} ${ey - r * .28 + a}" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const mouths = {
      happy: `<path d="M${cx - mw} ${my - 2} Q${cx} ${my + r * .3} ${cx + mw} ${my - 2}" stroke="${ink}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`,
      proud: `<path d="M${cx - mw * 1.2} ${my - 4} Q${cx} ${my + r * .42} ${cx + mw * 1.2} ${my - 4} Z" fill="#7A2E2E"/>`,
      sad: `<path d="M${cx - mw} ${my + 6} Q${cx} ${my - r * .2} ${cx + mw} ${my + 6}" stroke="${ink}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`,
      worried: `<path d="M${cx - mw} ${my + 3} q${mw / 2} ${-r * .12} ${mw} 0 t${mw} 0" stroke="${ink}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`,
      angry: `<path d="M${cx - mw} ${my + 5} Q${cx} ${my - r * .12} ${cx + mw} ${my + 5}" stroke="${ink}" stroke-width="${sw * 1.2}" fill="none" stroke-linecap="round"/>`,
      surprised: `<ellipse cx="${cx}" cy="${my + 2}" rx="${r * .13}" ry="${r * .17}" fill="#7A2E2E"/>`,
      neutral: `<path d="M${cx - mw * .7} ${my + 2} L${cx + mw * .7} ${my + 2}" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`,
      sneaky: `<path d="M${cx - mw} ${my + 2} Q${cx + mw * .2} ${my + r * .12} ${cx + mw} ${my - 6}" stroke="${ink}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`,
    };
    const brows = { sad: brow(4, -6), worried: brow(3, -5), angry: brow(-6, 5), surprised: brow(-8, -8), sneaky: brow(0, -5) }[mood] || '';
    const cheeks = ['happy', 'proud'].includes(mood)
      ? `<circle cx="${cx - r * .55}" cy="${cy + r * .32}" r="${r * .13}" fill="#FF8A8A" opacity=".45"/><circle cx="${cx + r * .55}" cy="${cy + r * .32}" r="${r * .13}" fill="#FF8A8A" opacity=".45"/>` : '';
    const tear = mood === 'sad' ? `<path d="M${cx - ex} ${ey + er * 1.6} q-${er} ${er * 2} 0 ${er * 2.6} q${er} -${er * .6} 0 -${er * 2.6}" fill="#7CC6FF"/>` : '';
    return brows + eyes + cheeks + tear + (mouths[mood] || mouths.neutral);
  }

  function hair(p, cx, cy, r, front) {
    const h = p.hair;
    const cap = `<path d="M${cx - r * 1.02} ${cy - r * .05} C${cx - r * 1.05} ${cy - r * 1.35} ${cx + r * 1.05} ${cy - r * 1.35} ${cx + r * 1.02} ${cy - r * .05} C${cx + r * .7} ${cy - r * .55} ${cx - r * .2} ${cy - r * .75} ${cx - r * 1.02} ${cy - r * .05}Z" fill="${h}"/>`;
    if (!front) {
      if (p.style === 'long') return `<path d="M${cx - r * 1.08} ${cy - r * .2} Q${cx - r * 1.2} ${cy + r * 1.4} ${cx - r * .7} ${cy + r * 1.5} L${cx + r * .7} ${cy + r * 1.5} Q${cx + r * 1.2} ${cy + r * 1.4} ${cx + r * 1.08} ${cy - r * .2}Z" fill="${h}"/>`;
      if (p.style === 'puffs') return `<circle cx="${cx - r * .95}" cy="${cy - r * .7}" r="${r * .45}" fill="${h}"/><circle cx="${cx + r * .95}" cy="${cy - r * .7}" r="${r * .45}" fill="${h}"/>`;
      if (p.style === 'bun') return `<circle cx="${cx}" cy="${cy - r * 1.12}" r="${r * .38}" fill="${h}"/>`;
      if (p.style === 'curly') return [-.8, -.4, 0, .4, .8].map(k => `<circle cx="${cx + k * r}" cy="${cy - r * (.85 - Math.abs(k) * .3)}" r="${r * .38}" fill="${h}"/>`).join('');
      return '';
    }
    return cap;
  }

  // A person. Returns the inside of a 120x170 viewBox, feet at the bottom.
  function person(id, mood = 'happy') {
    const p = CAST[id] || CAST.leo;
    const ad = !!p.adult;
    const cx = 60, cy = ad ? 40 : 56, r = ad ? 26 : 33;
    const top = cy + r - 2, w = ad ? 34 : 28;
    const body = `<path d="M${cx - w} 170 L${cx - w} ${top + 16} Q${cx - w} ${top} ${cx - w + 16} ${top} L${cx + w - 16} ${top} Q${cx + w} ${top} ${cx + w} ${top + 16} L${cx + w} 170Z" fill="${p.shirt}"/>`
      + `<path d="M${cx - w} ${top + 18} L${cx - w} 170 L${cx - w + 10} 170Z" fill="#000" opacity=".08"/>`
      + `<rect x="${cx - w - 10}" y="${top + 8}" width="12" height="${ad ? 66 : 50}" rx="6" fill="${p.shirt}"/><rect x="${cx + w - 2}" y="${top + 8}" width="12" height="${ad ? 66 : 50}" rx="6" fill="${p.shirt}"/>`
      + `<circle cx="${cx - w - 4}" cy="${top + (ad ? 76 : 60)}" r="7" fill="${p.skin}"/><circle cx="${cx + w + 4}" cy="${top + (ad ? 76 : 60)}" r="7" fill="${p.skin}"/>`;
    const neck = `<rect x="${cx - 7}" y="${cy + r - 8}" width="14" height="12" fill="${p.skin}"/>`;
    const head = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.skin}"/><circle cx="${cx - r}" cy="${cy + 4}" r="${r * .18}" fill="${p.skin}"/><circle cx="${cx + r}" cy="${cy + 4}" r="${r * .18}" fill="${p.skin}"/>`;
    const beard = p.beard ? `<path d="M${cx - r * .95} ${cy + r * .1} Q${cx - r * .8} ${cy + r * 1.15} ${cx} ${cy + r * 1.12} Q${cx + r * .8} ${cy + r * 1.15} ${cx + r * .95} ${cy + r * .1} Q${cx + r * .6} ${cy + r * .75} ${cx} ${cy + r * .72} Q${cx - r * .6} ${cy + r * .75} ${cx - r * .95} ${cy + r * .1}Z" fill="${p.hair}"/>` : '';
    const glasses = p.glasses ? `<g fill="none" stroke="#333" stroke-width="2.2"><circle cx="${cx - r * .36}" cy="${cy + 1}" r="${r * .24}"/><circle cx="${cx + r * .36}" cy="${cy + 1}" r="${r * .24}"/><path d="M${cx - r * .12} ${cy} h${r * .24}"/></g>` : '';
    return hair(p, cx, cy, r, false) + body + neck + head + beard + face(cx, cy, r, mood) + glasses + hair(p, cx, cy, r, true);
  }

  const personSvg = (id, mood, cls = '') => `<svg class="${cls}" viewBox="0 0 120 170" aria-hidden="true">${person(id, mood)}</svg>`;
  const headSvg = (id, mood, cls = '') => `<svg class="${cls}" viewBox="18 10 84 84" aria-hidden="true">${person(id, mood)}</svg>`;

  // ---------- Ollie the owl ----------
  function owl(mood = 'happy') {
    const wink = mood === 'wink';
    return `<svg viewBox="0 0 120 130" aria-hidden="true">
      <ellipse cx="60" cy="126" rx="34" ry="4" fill="#000" opacity=".12"/>
      <path d="M26 30 L36 8 L46 26Z M94 30 L84 8 L74 26Z" fill="#7A4A26"/>
      <ellipse cx="60" cy="72" rx="40" ry="50" fill="#9C6136"/>
      <path d="M22 66 Q8 92 30 112 Q30 86 36 70Z M98 66 Q112 92 90 112 Q90 86 84 70Z" fill="#7A4A26"/>
      <ellipse cx="60" cy="86" rx="26" ry="32" fill="#F6D8A8"/>
      <path d="M46 80 q4 4 8 0 M58 92 q4 4 8 0 M46 102 q4 4 8 0 M66 78 q4 4 8 0" stroke="#D9AE72" stroke-width="2" fill="none"/>
      <circle cx="42" cy="48" r="17" fill="#fff"/><circle cx="78" cy="48" r="17" fill="#fff"/>
      <circle cx="44" cy="50" r="8" fill="#2B2118"/>${wink ? '<path d="M70 50 q8 -8 16 0" stroke="#2B2118" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<circle cx="76" cy="50" r="8" fill="#2B2118"/><circle cx="79" cy="47" r="2.6" fill="#fff"/>'}
      <circle cx="47" cy="47" r="2.6" fill="#fff"/>
      <path d="M53 60 L60 74 L67 60Z" fill="#FF9F1C"/>
      <path d="M44 120 l-4 6 M50 120 l0 7 M56 120 l4 6 M64 120 l-4 6 M70 120 l0 7 M76 120 l4 6" stroke="#FF9F1C" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 22 Q60 6 90 22 L86 30 Q60 18 34 30Z" fill="#2EC4B6"/><circle cx="60" cy="12" r="5" fill="#FF5A4E"/>
    </svg>`;
  }

  // ---------- small things (each in a 100x100 box) ----------
  const PROPS = {
    ball: `<circle cx="50" cy="55" r="36" fill="#fff" stroke="#222" stroke-width="3"/><path d="M50 36 l14 10 -5 17 h-18 l-5 -17Z" fill="#222"/><path d="M50 19 v17 M64 46 l20 -6 M59 63 l12 18 M41 63 l-12 18 M36 46 l-20 -6" stroke="#222" stroke-width="3"/>`,
    pot: `<path d="M26 50 h48 l-7 44 h-34Z" fill="#E07A5F"/><rect x="22" y="44" width="56" height="10" rx="3" fill="#C8624A"/><path d="M50 44 C50 20 30 18 26 10 M50 44 C52 22 70 18 76 8 M50 44 V6" stroke="#3E8E41" stroke-width="4" fill="none"/><circle cx="26" cy="10" r="7" fill="#FF6B8B"/><circle cx="76" cy="8" r="7" fill="#FFD23F"/><circle cx="50" cy="6" r="7" fill="#9B5DE5"/>`,
    brokenPot: `<path d="M14 92 l10 -18 l14 6 l-4 12Z M40 94 l6 -20 l18 4 l-2 16Z M70 94 l4 -14 l16 6 l-4 8Z" fill="#E07A5F"/><path d="M30 72 l8 -10 l10 8" fill="#C8624A"/><path d="M52 74 C50 60 40 58 36 52" stroke="#3E8E41" stroke-width="4" fill="none"/><circle cx="36" cy="52" r="6" fill="#FF6B8B"/><circle cx="62" cy="66" r="5" fill="#FFD23F"/><ellipse cx="50" cy="96" rx="44" ry="4" fill="#6B4423" opacity=".35"/>`,
    cat: `<ellipse cx="54" cy="72" rx="28" ry="20" fill="#F4A259"/><circle cx="30" cy="52" r="18" fill="#F4A259"/><path d="M16 44 l2 -18 12 10Z M44 44 l-2 -18 -12 10Z" fill="#F4A259"/><circle cx="24" cy="52" r="3" fill="#222"/><circle cx="36" cy="52" r="3" fill="#222"/><path d="M28 59 q2 3 4 0" stroke="#222" stroke-width="2" fill="none"/><path d="M80 70 q18 -4 12 -26" stroke="#F4A259" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M44 66 h10 M48 76 h12" stroke="#D9822B" stroke-width="3"/>`,
    paper: `<rect x="20" y="8" width="60" height="84" rx="4" fill="#fff" stroke="#BBB" stroke-width="2"/><path d="M30 26 h40 M30 38 h40 M30 50 h34 M30 62 h40 M30 74 h28" stroke="#9EC5FE" stroke-width="3"/><text x="66" y="30" font-size="20" font-weight="700" fill="#E63946" font-family="sans-serif">10</text>`,
    star: `<path d="M50 6 l12 28 30 3 -23 20 7 30 -26 -16 -26 16 7 -30 -23 -20 30 -3Z" fill="#FFD23F" stroke="#E0A800" stroke-width="3" stroke-linejoin="round"/>`,
    tablet: `<rect x="14" y="20" width="72" height="56" rx="8" fill="#2B2D42"/><rect x="20" y="26" width="60" height="44" rx="3" fill="#7FDBFF"/><circle cx="42" cy="48" r="9" fill="#FFD23F"/><path d="M52 62 l10 -14 12 14Z" fill="#2EC4B6"/>`,
    gamepad: `<path d="M18 40 Q50 30 82 40 Q96 70 84 78 Q74 82 66 66 H34 Q26 82 16 78 Q4 70 18 40Z" fill="#3A86FF"/><path d="M28 50 h14 M35 43 v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="48" r="4" fill="#FFD23F"/><circle cx="74" cy="56" r="4" fill="#FF5A4E"/>`,
    book: `<path d="M10 24 Q30 18 50 26 V86 Q30 78 10 84Z" fill="#FF6B8B"/><path d="M90 24 Q70 18 50 26 V86 Q70 78 90 84Z" fill="#FF8FA6"/><path d="M18 36 q14 -4 26 2 M18 48 q14 -4 26 2 M56 38 q14 -6 26 -2 M56 50 q14 -6 26 -2" stroke="#fff" stroke-width="3" fill="none"/>`,
    tv: `<rect x="8" y="14" width="84" height="56" rx="6" fill="#2B2D42"/><rect x="14" y="20" width="72" height="44" rx="3" fill="#90E0EF"/><path d="M20 58 Q40 30 56 50 T84 40 V64 H20Z" fill="#52B788"/><rect x="40" y="70" width="20" height="10" fill="#2B2D42"/><rect x="28" y="80" width="44" height="6" rx="3" fill="#2B2D42"/>`,
    couch: `<rect x="6" y="40" width="88" height="40" rx="12" fill="#457B9D"/><rect x="2" y="50" width="16" height="36" rx="8" fill="#1D3557"/><rect x="82" y="50" width="16" height="36" rx="8" fill="#1D3557"/><rect x="16" y="58" width="68" height="22" rx="6" fill="#5A8FB5"/>`,
    tray: `<rect x="8" y="58" width="84" height="12" rx="6" fill="#ADB5BD"/><path d="M30 60 q8 -22 20 -8 q6 -16 18 -2 q10 -6 8 10Z" fill="#E9C46A"/><path d="M34 56 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0" stroke="#E63946" stroke-width="4" fill="none"/><circle cx="20" cy="84" r="5" fill="#E63946"/><circle cx="80" cy="90" r="4" fill="#E63946"/><path d="M60 86 q8 -4 14 4" stroke="#E9C46A" stroke-width="4" fill="none"/>`,
    plant: `<path d="M50 92 V40" stroke="#3E8E41" stroke-width="5"/><path d="M50 62 Q28 58 22 42 Q42 40 50 58Z M50 52 Q72 48 78 32 Q58 30 50 48Z" fill="#5CC26A"/><circle cx="40" cy="30" r="8" fill="#E63946"/><circle cx="62" cy="22" r="8" fill="#E63946"/><circle cx="52" cy="36" r="7" fill="#E63946"/><rect x="30" y="84" width="40" height="12" rx="3" fill="#8B5E3C"/>`,
    wilted: `<path d="M50 92 V60 Q50 44 66 46" stroke="#8D7B4A" stroke-width="5" fill="none"/><path d="M50 74 Q32 78 26 92 Q42 90 50 78Z M66 46 Q78 52 76 66 Q66 58 66 48Z" fill="#B5A45A"/><rect x="30" y="84" width="40" height="12" rx="3" fill="#8B5E3C"/>`,
    can: `<path d="M20 44 h46 l-4 42 h-38Z" fill="#4CC9F0"/><path d="M66 50 l26 -14 v8 l-24 14Z" fill="#4CC9F0"/><path d="M28 44 q18 -20 34 0" stroke="#3A9DC0" stroke-width="5" fill="none"/><path d="M92 40 q4 12 -2 22 M86 46 q4 12 -2 22" stroke="#7FDBFF" stroke-width="3" fill="none"/>`,
    piggy: `<ellipse cx="50" cy="58" rx="36" ry="28" fill="#FF8FAB"/><circle cx="82" cy="56" r="11" fill="#FFB3C6"/><circle cx="79" cy="54" r="2" fill="#7A2E4A"/><circle cx="85" cy="54" r="2" fill="#7A2E4A"/><circle cx="70" cy="46" r="3" fill="#2B2118"/><path d="M60 32 l6 -12 6 12Z" fill="#FF8FAB"/><rect x="38" y="30" width="20" height="5" rx="2" fill="#7A2E4A"/><rect x="26" y="78" width="10" height="14" rx="4" fill="#FF8FAB"/><rect x="60" y="78" width="10" height="14" rx="4" fill="#FF8FAB"/><path d="M14 54 q-10 -4 -6 -12" stroke="#FF8FAB" stroke-width="4" fill="none"/>`,
    coin: `<circle cx="50" cy="50" r="40" fill="#FFD23F" stroke="#E0A800" stroke-width="6"/><circle cx="50" cy="50" r="26" fill="none" stroke="#F4B400" stroke-width="4"/><path d="M42 50 l6 6 12 -14" stroke="#B8860B" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    candy: `<circle cx="50" cy="50" r="20" fill="#F15BB5"/><path d="M30 50 l-18 -12 v24Z M70 50 l18 -12 v24Z" fill="#F15BB5"/><path d="M38 40 q12 8 24 20" stroke="#fff" stroke-width="5" fill="none"/>`,
    volcano: `<path d="M10 94 L38 34 H62 L90 94Z" fill="#8B5E3C"/><path d="M38 34 q12 10 24 0 l-4 14 q-8 6 -16 0Z" fill="#E63946"/><path d="M44 30 q-8 -16 4 -22 q2 10 8 8 q10 -8 6 12" fill="#FF9F1C"/>`,
    glasses: `<g fill="#9EE7FF" stroke="#FF5A4E" stroke-width="6"><circle cx="28" cy="52" r="20"/><circle cx="72" cy="52" r="20"/></g><path d="M46 50 q4 -6 8 0" stroke="#FF5A4E" stroke-width="6" fill="none"/><path d="M20 44 l10 -6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    owl: '',
    briefcase: `<rect x="14" y="34" width="72" height="50" rx="6" fill="#6D4C41"/><rect x="38" y="24" width="24" height="12" rx="4" fill="none" stroke="#6D4C41" stroke-width="5"/><rect x="14" y="52" width="72" height="6" fill="#5D4037"/>`,
    groceries: `<path d="M20 40 h60 l-6 52 h-48Z" fill="#D4A373"/><circle cx="36" cy="34" r="10" fill="#E63946"/><path d="M52 40 V12" stroke="#52B788" stroke-width="8" stroke-linecap="round"/><circle cx="66" cy="32" r="9" fill="#FFD23F"/>`,
    pan: `<circle cx="42" cy="60" r="28" fill="#495057"/><circle cx="42" cy="60" r="20" fill="#F4A261"/><rect x="68" y="56" width="30" height="8" rx="4" fill="#212529"/><path d="M30 30 q4 -10 0 -20 M42 30 q4 -10 0 -20 M54 30 q4 -10 0 -20" stroke="#ADB5BD" stroke-width="3" fill="none"/>`,
    alarm: `<circle cx="50" cy="56" r="32" fill="#FF5A4E"/><circle cx="50" cy="56" r="24" fill="#fff"/><path d="M50 56 V40 M50 56 l12 8" stroke="#222" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="22" r="10" fill="#FF5A4E"/><circle cx="74" cy="22" r="10" fill="#FF5A4E"/>`,
    moon: `<path d="M64 14 A38 38 0 1 0 86 70 A30 30 0 1 1 64 14Z" fill="#FFE66D"/>`,
    wallet: `<rect x="12" y="30" width="76" height="50" rx="8" fill="#6D4C41"/><rect x="56" y="44" width="32" height="22" rx="6" fill="#8D6E63"/><circle cx="66" cy="55" r="4" fill="#FFD23F"/>`,
    phone: `<rect x="30" y="8" width="40" height="84" rx="8" fill="#2B2D42"/><rect x="34" y="16" width="32" height="64" rx="3" fill="#B8F2E6"/><path d="M38 28 h20 M38 38 h24 M38 48 h16" stroke="#2EC4B6" stroke-width="4"/>`,
    snowball: `<circle cx="50" cy="54" r="40" fill="#F8FBFF" stroke="#BFD7EA" stroke-width="3"/><path d="M28 40 q8 -8 18 -4" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="64" cy="66" r="5" fill="#DCEBF7"/><circle cx="38" cy="70" r="4" fill="#DCEBF7"/>`,
    heart: `<path d="M50 88 C10 62 6 30 28 22 C40 18 48 26 50 34 C52 26 60 18 72 22 C94 30 90 62 50 88Z" fill="#FF6B8B"/>`,
  };
  const prop = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${name === 'owl' ? owl() : PROPS[name] || ''}</svg>`;

  // ---------- places (400 x 240) ----------
  const ground = (c, y = 196) => `<rect x="0" y="${y}" width="400" height="${240 - y}" fill="${c}"/>`;
  const windowSky = (x, y, night) => `<rect x="${x}" y="${y}" width="78" height="62" rx="6" fill="#fff"/><rect x="${x + 5}" y="${y + 5}" width="68" height="52" rx="3" fill="${night ? '#1B2A4A' : '#8ED1FC'}"/>${night ? `<circle cx="${x + 50}" cy="${y + 22}" r="9" fill="#FFE66D"/><circle cx="${x + 20}" cy="${y + 16}" r="1.6" fill="#fff"/><circle cx="${x + 30}" cy="${y + 40}" r="1.6" fill="#fff"/>` : `<circle cx="${x + 54}" cy="${y + 18}" r="8" fill="#FFE66D"/><ellipse cx="${x + 24}" cy="${y + 34}" rx="14" ry="6" fill="#fff"/>`}<path d="M${x + 39} ${y + 5} v52 M${x + 5} ${y + 31} h68" stroke="#fff" stroke-width="4"/>`;
  const SCENES = {
    home: `<rect width="400" height="240" fill="#FFE8C2"/><path d="M0 0 H400 V12 H0Z" fill="#FFD9A0"/>${windowSky(250, 34)}<rect x="60" y="40" width="58" height="44" rx="4" fill="#fff"/><rect x="65" y="45" width="48" height="34" fill="#FFB4A2"/><path d="M68 76 l12 -16 10 10 8 -6 12 12Z" fill="#6D9773"/>${ground('#C98F5C')}<rect x="0" y="190" width="400" height="8" fill="#A8744A"/>`,
    living: `<rect width="400" height="240" fill="#E6F0FF"/>${windowSky(290, 30)}<rect x="40" y="36" width="70" height="46" rx="4" fill="#fff"/><rect x="45" y="41" width="60" height="36" fill="#FFD6A5"/>${ground('#B08968')}<rect x="0" y="190" width="400" height="8" fill="#8B6B4F"/>`,
    kitchen: `<rect width="400" height="240" fill="#FFF3D6"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40}" y="92" width="38" height="38" fill="#FFFFFF" opacity=".7"/>`).join('')}<rect x="0" y="130" width="400" height="12" fill="#E9C46A"/><rect x="0" y="142" width="400" height="56" fill="#F4A261"/>${windowSky(160, 16)}${ground('#D9B38C')}`,
    night: `<rect width="400" height="240" fill="#3D3B8E"/>${windowSky(270, 36, 1)}<rect x="20" y="150" width="170" height="40" rx="10" fill="#6C63FF"/><rect x="20" y="130" width="50" height="30" rx="10" fill="#fff"/><rect x="60" y="140" width="130" height="30" rx="8" fill="#FFB4A2"/>${ground('#2E2B6B')}`,
    school: `<rect width="400" height="240" fill="#DFF3E4"/><rect x="40" y="26" width="200" height="104" rx="6" fill="#2F5D50" stroke="#A47148" stroke-width="8"/><path d="M60 56 q20 -10 40 0 t40 0 M60 80 h70 M60 100 h110" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><text x="150" y="66" fill="#FFE66D" font-size="18" font-family="sans-serif" font-weight="700">A B C</text><circle cx="320" cy="56" r="24" fill="#fff" stroke="#333" stroke-width="3"/><path d="M320 56 V40 M320 56 l10 6" stroke="#333" stroke-width="3"/>${ground('#B5838D')}`,
    lunch: `<rect width="400" height="240" fill="#FFF1E6"/><rect x="0" y="40" width="400" height="18" fill="#FFB4A2"/>${windowSky(30, 70)}${windowSky(150, 70)}<rect x="270" y="70" width="110" height="60" rx="6" fill="#E9C46A"/><text x="290" y="106" font-size="16" font-family="sans-serif" font-weight="700" fill="#7A4E1F">LUNCH</text>${ground('#CDB4DB')}`,
    library: `<rect width="400" height="240" fill="#F1E3D3"/>${[30, 140, 250].map(x => `<rect x="${x}" y="30" width="100" height="150" fill="#8B5E3C"/>${[44, 84, 124].map(y => `<rect x="${x + 6}" y="${y}" width="88" height="34" fill="#6D4C41"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<rect x="${x + 10 + k * 12}" y="${y + 4}" width="10" height="30" fill="${['#E63946', '#FFD23F', '#3A86FF', '#2EC4B6', '#9B5DE5', '#FF7A45', '#5CC26A'][k]}"/>`).join('')}`).join('')}`).join('')}${ground('#A3B18A')}`,
    park: `<rect width="400" height="240" fill="#8ED1FC"/><circle cx="340" cy="44" r="24" fill="#FFE66D"/><ellipse cx="90" cy="46" rx="34" ry="12" fill="#fff"/><ellipse cx="210" cy="30" rx="26" ry="9" fill="#fff"/><path d="M0 170 Q100 120 200 160 T400 150 V240 H0Z" fill="#7BC47F"/><rect x="40" y="96" width="14" height="80" fill="#8B5E3C"/><circle cx="47" cy="90" r="34" fill="#3E8E41"/><circle cx="26" cy="104" r="22" fill="#4FA352"/>${ground('#6AB46E', 200)}`,
    snow: `<rect width="400" height="240" fill="#CDEBFF"/><path d="M0 150 Q120 90 220 130 T400 110 V240 H0Z" fill="#fff"/>${[[40, 120], [320, 92], [360, 112]].map(([x, y]) => `<path d="M${x} ${y} l18 40 h-36Z M${x} ${y + 18} l22 44 h-44Z" fill="#2D6A4F"/>`).join('')}${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 67) % 400}" cy="${(i * 37) % 120}" r="2.5" fill="#fff"/>`).join('')}${ground('#EEF6FF', 200)}`,
    garden: `<rect width="400" height="240" fill="#A0E7FF"/><circle cx="60" cy="40" r="22" fill="#FFE66D"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 30}" y="120" width="20" height="70" rx="4" fill="#FFF3D6"/>`).join('')}<rect x="0" y="140" width="400" height="8" fill="#F1D9B5"/>${ground('#8B5E3C', 186)}<path d="M0 186 H400" stroke="#6B4423" stroke-width="4"/>`,
    store: `<rect width="400" height="240" fill="#E0FBFC"/>${[20, 130].map(x => `<rect x="${x}" y="40" width="96" height="120" fill="#fff" stroke="#C2DFE3" stroke-width="4"/>${[60, 100, 140].map(y => `<rect x="${x}" y="${y}" width="96" height="6" fill="#C2DFE3"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${x + 14 + k * 17}" cy="${y - 8}" r="7" fill="${['#E63946', '#FFD23F', '#5CC26A', '#FF7A45', '#9B5DE5'][(k + y) % 5]}"/>`).join('')}`).join('')}`).join('')}<rect x="260" y="120" width="140" height="70" fill="#5C677D"/><rect x="300" y="96" width="40" height="26" rx="3" fill="#2B2D42"/>${ground('#9DB4C0')}`,
    office: `<rect width="400" height="240" fill="#EDF2FB"/>${windowSky(40, 30)}${windowSky(140, 30)}<rect x="240" y="120" width="140" height="12" fill="#6D4C41"/><rect x="290" y="80" width="56" height="40" rx="4" fill="#2B2D42"/><rect x="294" y="84" width="48" height="30" fill="#90E0EF"/>${ground('#ADB5BD')}`,
  };

  // Compose a story picture: { bg, c: [[who, mood, x]], p: [[prop, x, y, size]] }
  function scene(s) {
    const props = (s.p || []).map(([n, x, y, size = 60]) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 100 100">${n === 'owl' ? owl() : PROPS[n] || ''}</svg>`).join('');
    const people = (s.c || []).map(([who, mood, x]) => {
      const ad = CAST[who] && CAST[who].adult, h = ad ? 176 : 138, w = h * 120 / 170;
      return `<svg x="${x}" y="${236 - h}" width="${w}" height="${h}" viewBox="0 0 120 170">${person(who, mood)}</svg>`;
    }).join('');
    return `<svg class="scene" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${s.alt || ''}">${SCENES[s.bg] || SCENES.home}${props}${people}</svg>`;
  }

  // ---------- simple drawn icons (24x24) ----------
  const ICONS = {
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="2"/>',
    star: '<path d="M12 2l3 7 7 .6-5.4 4.6 1.7 7L12 17.4 5.7 21.2l1.7-7L2 9.6 9 9z" fill="currentColor"/>',
    medal: '<circle cx="12" cy="15" r="6" fill="currentColor"/><path d="M8 2l4 7 4-7" stroke="currentColor" stroke-width="2.4" fill="none"/>',
    people: '<circle cx="8" cy="8" r="3.5" fill="currentColor"/><circle cx="16.5" cy="9" r="3" fill="currentColor"/><path d="M1.5 20c.5-4.5 3-7 6.5-7s6 2.5 6.5 7zM13 20c.3-3.3 1.6-5.6 3.5-5.6S21 16 22.5 20z" fill="currentColor"/>',
    back: '<path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    next: '<path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M3 3v5h5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    book: '<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1zM21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z" fill="currentColor"/>',
    play: '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M10 8l6 4-6 4z" fill="#fff"/>',
    think: '<path d="M12 3a7 7 0 0 0-4 12.7V18h8v-2.3A7 7 0 0 0 12 3z" fill="currentColor"/><rect x="9" y="19.5" width="6" height="2" rx="1" fill="currentColor"/>',
    talk: '<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor"/>',
    check: '<path d="M5 12l5 5 9-10" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/>',
  };
  const icon = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  return { CAST, person, personSvg, headSvg, owl, prop, PROPS, scene, icon };
})();
