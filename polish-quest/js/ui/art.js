/* Polish Quest — all artwork is generated SVG: icons, character portraits, location scenes, city map. */
(function () {
  'use strict';
  const PQ = window.PQ, U = PQ.U;

  /* ---------- icons (24×24 stroke) ---------- */
  const P = {
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM8 7h7',
    cap: 'M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 2 9 2 12 0v-5',
    ear: 'M6 9a6 6 0 1 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0M9 9a3 3 0 0 1 6 0',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    trophy: 'M8 4h8v5a4 4 0 0 1-8 0V4zM4 5h4v2a3 3 0 0 1-4 0V5zM20 5h-4v2a3 3 0 0 0 4 0V5zM12 13v4M8 21h8M9 17h6',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    sound: 'M4 9v6h4l5 4V5L8 9H4zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14',
    mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
    lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3z',
    coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9h4.5a2 2 0 0 1 0 4H10v-4M10 13h4',
    check: 'M4 12l5 5L20 6',
    x: 'M6 6l12 12M18 6 6 18',
    chat: 'M4 5h16v11H9l-5 4V5z',
    brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 3 5 3 3 0 0 0 5 1V5a3 3 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-3 5 3 3 0 0 1-5 1',
    cup: 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2',
    heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
    fire: 'M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z',
    repeat: 'M4 12a7 7 0 0 1 12-5l2 2M20 12a7 7 0 0 1-12 5l-2-2M18 4v5h-5M6 20v-5h5',
    up: 'M12 19V5M6 11l6-6 6 6',
    play: 'M7 4l13 8-13 8V4z',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    back: 'M19 12H5M11 6l-6 6 6 6',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .3-1.5-1.5L17 5l-3-1-1 2h-2L10 4 7 5l.5 2L6 8.5 4 8.3 3 11l2 1v0l-2 1 1 3 2-.3 1.5 1.5L7 19l3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .2 1-2.7-2-1z',
    home: 'M3 11l9-7 9 7v9h-6v-6H9v6H3v-9z',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
    pin: 'M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    bag: 'M5 8h14l-1 13H6L5 8zM9 8V6a3 3 0 0 1 6 0v2'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (P[name] || P.star) + '"/></svg>';
  }

  /* ---------- character portrait ---------- */
  function avatar(id, size) {
    const n = PQ.World.npc(id); const a = Object.assign({}, n.av);
    if (id === 'you' && PQ.G.s.profile) {
      const opts = PQ.Art.youLooks[PQ.G.s.profile.avatar || 0] || PQ.Art.youLooks[0];
      Object.assign(a, opts);
    }
    const hairBack = {
      long: '<path d="M26 42c0-18 10-27 24-27s24 9 24 27v34H26z" fill="' + a.hair + '"/>',
      bun: '<circle cx="50" cy="16" r="9" fill="' + a.hair + '"/>',
      curly: '<g fill="' + a.hair + '">' + [[30, 34], [38, 22], [50, 18], [62, 22], [70, 34], [27, 46], [73, 46]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="10"/>').join('') + '</g>'
    }[a.style] || '';
    const hairFront = {
      short: '<path d="M31 40c0-14 8-21 19-21s19 7 19 21c-4-7-11-9-19-9s-15 2-19 9z" fill="' + a.hair + '"/>',
      long: '<path d="M30 42c0-15 9-23 20-23s20 8 20 23c-6-9-12-12-22-11-8 1-13 5-18 11z" fill="' + a.hair + '"/>',
      bun: '<path d="M31 40c1-13 9-19 19-19s18 6 19 19c-5-6-11-9-19-9s-14 3-19 9z" fill="' + a.hair + '"/>',
      curly: '',
      bald: '<path d="M32 44c-1-4 0-7 1-9M68 44c1-4 0-7-1-9" stroke="' + a.hair + '" stroke-width="4" fill="none"/>'
    }[a.style] || '';
    const extra = {
      glasses: '<g fill="none" stroke="#1b1d24" stroke-width="1.8"><circle cx="42" cy="47" r="6"/><circle cx="58" cy="47" r="6"/><path d="M48 47h4"/></g>',
      beard: '<path d="M36 52c2 13 8 17 14 17s12-4 14-17c-4 5-9 6-14 6s-10-1-14-6z" fill="' + a.hair + '"/>',
      moustache: '<path d="M42 58c3-2 6-2 8 0 2-2 5-2 8 0-3 2-6 2-8 1-2 1-5 1-8-1z" fill="' + a.hair + '"/>',
      cap: '<path d="M29 36c2-12 10-18 21-18s19 6 21 18z" fill="#2f4a3a"/><rect x="26" y="34" width="48" height="5" rx="2" fill="#1f3328"/><circle cx="50" cy="27" r="3" fill="#e0b13a"/>',
      hat: '<path d="M30 33c3-10 10-14 20-14s17 4 20 14z" fill="#6b4a2b"/><rect x="22" y="31" width="56" height="5" rx="2.5" fill="#55391f"/>',
      scarf: '<path d="M38 70l12 6 12-6-3 8-9 4-9-4z" fill="#e0362c"/>',
      tie: '<path d="M48 72h4l2 3-2 14h-4l-2-14z" fill="#e0362c"/>'
    }[a.extra] || '';
    return '<svg class="av" viewBox="0 0 100 100" width="' + (size || 64) + '" height="' + (size || 64) + '" role="img" aria-label="' + U.esc(n.name) + '">' +
      '<circle cx="50" cy="50" r="50" fill="var(--av-bg)"/>' +
      '<clipPath id="avc-' + id + '"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#avc-' + id + ')">' +
      hairBack +
      '<path d="M14 104c2-20 16-30 36-30s34 10 36 30z" fill="' + a.top + '"/>' +
      '<rect x="44" y="60" width="12" height="16" rx="5" fill="' + a.skin + '" />' +
      '<ellipse cx="50" cy="46" rx="18" ry="21" fill="' + a.skin + '"/>' +
      '<circle cx="43" cy="47" r="2" fill="#1b1d24"/><circle cx="57" cy="47" r="2" fill="#1b1d24"/>' +
      '<path d="M44 58c4 3 8 3 12 0" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      hairFront + extra + '</g></svg>';
  }

  /* ---------- Wrocław townhouses ---------- */
  const FACADE = ['#f4c95d', '#e98a6b', '#9fd3c7', '#f2a7a0', '#b9c7e8', '#f7e1a6', '#c7e0a3', '#e5b8d8', '#ffd08a'];
  function houses(x0, base, count, seed, scale) {
    const rnd = U.seeded(seed); scale = scale || 1;
    let x = x0, out = '';
    for (let i = 0; i < count; i++) {
      const w = (56 + rnd() * 34) * scale, h = (110 + rnd() * 70) * scale, c = FACADE[Math.floor(rnd() * FACADE.length)];
      const top = base - h, roof = rnd();
      out += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
      if (roof < 0.5) { // stepped gable
        const s = w / 5;
        out += '<path d="M' + x + ' ' + top + 'h' + s + 'v-' + 14 * scale + 'h' + s + 'v-' + 14 * scale + 'h' + s + 'v' + 14 * scale + 'h' + s + 'v' + 14 * scale + 'h' + s + 'z" fill="' + c + '"/>';
      } else {
        out += '<path d="M' + x + ' ' + top + 'L' + (x + w / 2) + ' ' + (top - 34 * scale) + 'L' + (x + w) + ' ' + top + 'z" fill="#b5523b"/>';
      }
      out += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="url(#shade)"/>';
      const cols = w > 75 * scale ? 3 : 2, rows = Math.floor(h / (34 * scale));
      for (let r = 0; r < rows - 1; r++) for (let k = 0; k < cols; k++) {
        out += '<rect x="' + (x + (w / (cols + 1)) * (k + 1) - 5 * scale) + '" y="' + (top + 14 * scale + r * 32 * scale) + '" width="' + 10 * scale + '" height="' + 16 * scale + '" rx="' + 3 * scale + '" fill="#2b3550" opacity=".78"/>';
      }
      out += '<rect x="' + (x + w / 2 - 8 * scale) + '" y="' + (base - 24 * scale) + '" width="' + 16 * scale + '" height="' + 24 * scale + '" rx="' + 6 * scale + '" fill="#5a3b2a"/>';
      x += w + 2;
    }
    return out;
  }
  const DEFS = '<defs><linearGradient id="shade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>' +
    '<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ff"/><stop offset="1" stop-color="#dff0ff"/></linearGradient>' +
    '<linearGradient id="skyEve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d6e"/><stop offset=".55" stop-color="#e8705a"/><stop offset="1" stop-color="#ffc36b"/></linearGradient>' +
    '<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e6"/><stop offset="1" stop-color="#f1dcc3"/></linearGradient></defs>';

  function townHall(x, base) {
    return '<g transform="translate(' + x + ',' + base + ')">' +
      '<rect x="0" y="-150" width="150" height="150" fill="#c96a45"/><rect x="0" y="-150" width="150" height="150" fill="url(#shade)"/>' +
      '<path d="M-6 -150h162l-20-60H14z" fill="#5c6f7a"/>' +
      [10, 55, 100].map((dx) => '<path d="M' + dx + ' -150l20-50 20 50z" fill="#c96a45"/><path d="M' + (dx + 6) + ' -150l14-36 14 36z" fill="#e2a37f"/>').join('') +
      '<rect x="62" y="-270" width="26" height="70" fill="#c96a45"/><path d="M58 -270h34l-17-40z" fill="#3e5560"/><circle cx="75" cy="-235" r="9" fill="#f4e3c1" stroke="#4a3a2a" stroke-width="2"/>' +
      [20, 60, 100].map((dx) => '<path d="M' + dx + ' -40v-50a15 15 0 0 1 30 0v50z" fill="#3a3d56"/>').join('') +
      '<rect x="64" y="-40" width="22" height="40" rx="10" fill="#4a3022"/></g>';
  }

  function person(x, y, color, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><circle cx="0" cy="-46" r="8" fill="#e9b996"/><path d="M-12 0v-26a12 12 0 0 1 24 0V0z" fill="' + color + '"/></g>';
  }

  const SCENES = {
    airport: () => '<rect width="800" height="300" fill="url(#skyDay)"/>' +
      '<path d="M520 70l60-8 90-30 14 4-60 34 70-2 16-18 10 2-8 26-2 2-70 6-70 22-12-4 30-24z" fill="#fff" opacity=".9"/>' +
      '<rect x="0" y="120" width="800" height="180" fill="#dfe6ee"/>' + Array.from({ length: 9 }, (_, i) => '<rect x="' + (i * 90 + 10) + '" y="128" width="80" height="100" fill="#a8cbe8" opacity=".75"/>').join('') +
      '<rect x="0" y="228" width="800" height="72" fill="#c4ccd6"/><rect x="40" y="200" width="200" height="50" rx="8" fill="#2446a8"/><rect x="40" y="196" width="200" height="8" rx="4" fill="#1a3480"/>' +
      '<rect x="300" y="140" width="190" height="34" rx="6" fill="#1b1d24"/><text x="316" y="163" fill="#ffd23f" font-size="15" font-family="monospace">PRZYLOTY  ARRIVALS</text>' +
      person(560, 262, '#e0362c') + person(610, 262, '#5b4b8a', .9) + person(700, 262, '#1f8a70'),
    hostel: () => '<rect width="800" height="300" fill="url(#wall)"/><rect y="230" width="800" height="70" fill="#a7744d"/>' +
      Array.from({ length: 16 }, (_, i) => '<rect x="' + i * 50 + '" y="230" width="2" height="70" fill="#8d5f3e"/>').join('') +
      '<rect x="60" y="40" width="220" height="130" rx="8" fill="#2446a8" opacity=".12"/><rect x="80" y="60" width="180" height="90" fill="#9fd3c7"/>' + houses(80, 150, 4, 'h', .42) +
      '<rect x="360" y="150" width="380" height="90" rx="6" fill="#5a3b2a"/><rect x="350" y="142" width="400" height="14" rx="4" fill="#7a5236"/>' +
      '<rect x="560" y="40" width="160" height="80" rx="6" fill="#f7efe3" stroke="#7a5236" stroke-width="3"/>' + Array.from({ length: 8 }, (_, i) => '<circle cx="' + (580 + (i % 4) * 38) + '" cy="' + (62 + Math.floor(i / 4) * 34) + '" r="5" fill="#e0b13a"/>').join('') +
      '<text x="380" y="198" font-size="22" fill="#f7e1a6" font-family="Barlow, sans-serif" font-weight="700">RECEPCJA</text>',
    cafe: () => '<rect width="800" height="300" fill="#3d2f2a"/><rect y="0" width="800" height="200" fill="#4c3a32"/>' +
      Array.from({ length: 4 }, (_, i) => '<path d="M' + (120 + i * 180) + ' 0v40" stroke="#1b1d24" stroke-width="2"/><path d="M' + (100 + i * 180) + ' 40h40l-8 18h-24z" fill="#e0b13a"/><circle cx="' + (120 + i * 180) + '" cy="64" r="10" fill="#ffe29a" opacity=".85"/>').join('') +
      '<rect x="30" y="80" width="250" height="100" rx="6" fill="#2a201c"/><text x="48" y="110" fill="#f4e3c1" font-size="16" font-family="Barlow, sans-serif">KAWA · 12 zł</text><text x="48" y="136" fill="#f4e3c1" font-size="16" font-family="Barlow, sans-serif">HERBATA · 10 zł</text><text x="48" y="162" fill="#f4e3c1" font-size="16" font-family="Barlow, sans-serif">CIASTKO · 14 zł</text>' +
      '<rect x="0" y="200" width="800" height="100" fill="#b5784f"/><rect x="0" y="196" width="800" height="10" fill="#d9a06f"/>' +
      '<rect x="470" y="130" width="120" height="70" rx="8" fill="#c8ccd1"/><rect x="490" y="150" width="20" height="30" fill="#1b1d24"/><rect x="545" y="150" width="20" height="30" fill="#1b1d24"/>' +
      '<path d="M650 178h40v18a20 20 0 0 1-40 0z" fill="#fff"/><path d="M660 168c0-6 6-6 6-12M676 168c0-6 6-6 6-12" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>',
    rynek: () => '<rect width="800" height="300" fill="url(#skyDay)"/>' + houses(-10, 250, 5, 'r1', .9) + townHall(330, 250) + houses(520, 250, 4, 'r2', .9) +
      '<rect y="250" width="800" height="50" fill="#d8c8b0"/>' + Array.from({ length: 20 }, (_, i) => '<rect x="' + i * 40 + '" y="262" width="38" height="2" fill="#c3b195"/>').join('') +
      '<g transform="translate(250,268)"><ellipse cx="0" cy="22" rx="14" ry="3" fill="#000" opacity=".2"/><path d="M-8 20v-14a8 8 0 0 1 16 0v14z" fill="#8c6a3a"/><circle cx="0" cy="-2" r="6" fill="#b08a54"/><path d="M-7 -4l7-12 7 12z" fill="#7a5a30"/></g>' +
      person(620, 290, '#2446a8') + person(660, 292, '#e0362c', .95),
    shop: () => '<rect width="800" height="300" fill="#f3f1ec"/>' +
      [40, 110, 180].map((y) => '<rect x="20" y="' + y + '" width="460" height="10" fill="#b8bec7"/>' + Array.from({ length: 11 }, (_, i) => '<rect x="' + (30 + i * 41) + '" y="' + (y - 44) + '" width="30" height="44" rx="4" fill="' + ['#e0362c', '#2446a8', '#1f8a70', '#f0b429', '#7a2e8e'][(i + y) % 5] + '" opacity=".85"/>').join('')).join('') +
      '<rect x="520" y="150" width="260" height="90" rx="6" fill="#2d6a9f"/><rect x="540" y="120" width="70" height="40" rx="4" fill="#1b1d24"/><text x="548" y="146" fill="#5fffa0" font-size="14" font-family="monospace">9,50 zł</text>' +
      '<path d="M640 150c-10 0-20-10-14-24 8-14 34-14 42 0 6 14-4 24-14 24z" fill="#d9a35f"/><rect x="690" y="110" width="22" height="40" rx="5" fill="#9fd3e8"/>' +
      '<rect y="240" width="800" height="60" fill="#d5d9de"/>',
    school: () => '<rect width="800" height="300" fill="url(#wall)"/><rect x="120" y="40" width="420" height="160" rx="6" fill="#2f5d4a"/><rect x="110" y="34" width="440" height="10" rx="3" fill="#8d5f3e"/>' +
      '<text x="150" y="95" fill="#f1f1e6" font-size="28" font-family="Georgia, serif">Dzień dobry!</text><text x="150" y="140" fill="#f1f1e6" font-size="20" font-family="Georgia, serif">ą ć ę ł ń ó ś ź ż</text><text x="150" y="176" fill="#f4c95d" font-size="18" font-family="Georgia, serif">jestem · jesteś · jest</text>' +
      '<rect x="600" y="50" width="150" height="110" fill="#9fd3c7"/>' + houses(600, 160, 2, 's', .45) + '<rect x="600" y="50" width="150" height="110" fill="none" stroke="#fff" stroke-width="8"/>' +
      '<rect y="230" width="800" height="70" fill="#c9a27a"/>' + [80, 330, 580].map((x) => '<rect x="' + x + '" y="214" width="160" height="14" rx="3" fill="#7a5236"/><rect x="' + (x + 10) + '" y="228" width="8" height="50" fill="#5a3b2a"/><rect x="' + (x + 142) + '" y="228" width="8" height="50" fill="#5a3b2a"/>').join(''),
    phone: () => '<rect width="800" height="300" fill="#f5f6fa"/><rect x="0" y="0" width="800" height="54" fill="#e0362c"/><text x="40" y="36" fill="#fff" font-size="22" font-family="Barlow, sans-serif" font-weight="700">SALON · KARTY SIM · TELEFONY</text>' +
      Array.from({ length: 6 }, (_, i) => '<rect x="' + (60 + i * 115) + '" y="86" width="62" height="110" rx="10" fill="#1b1d24"/><rect x="' + (65 + i * 115) + '" y="94" width="52" height="92" rx="5" fill="' + ['#8ec5ff', '#ffc36b', '#9fd3c7', '#e5b8d8', '#c7e0a3', '#b9c7e8'][i] + '"/>').join('') +
      '<rect x="0" y="210" width="800" height="90" fill="#d9dce5"/><rect x="200" y="200" width="400" height="18" rx="6" fill="#ffffff"/>',
    island: () => '<rect width="800" height="300" fill="url(#skyEve)"/><circle cx="640" cy="150" r="40" fill="#ffd27a" opacity=".9"/>' + houses(0, 190, 6, 'i', .6) +
      '<path d="M380 190c40-30 160-30 200 0" stroke="#3a3d56" stroke-width="8" fill="none"/><path d="M370 190h220" stroke="#3a3d56" stroke-width="6"/>' +
      '<rect y="190" width="800" height="50" fill="#3f5f8a"/><path d="M0 205h800M0 222h800" stroke="#ffd27a" stroke-opacity=".35" stroke-width="2" stroke-dasharray="20 30"/>' +
      '<path d="M0 240c200-14 600-14 800 0v60H0z" fill="#4f7a3a"/>' + [90, 250, 700].map((x) => '<rect x="' + (x - 4) + '" y="180" width="8" height="70" fill="#4a3022"/><circle cx="' + x + '" cy="170" r="34" fill="#2f5a2c"/>').join('') +
      person(420, 290, '#1f8a70') + person(460, 292, '#f0b429', .95) + person(520, 290, '#7a2e8e')
  };

  function scene(key) {
    const fn = SCENES[key] || SCENES.rynek;
    return '<svg class="scene-svg" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + DEFS + fn() + '</svg>';
  }

  /* ---------- title-screen skyline ---------- */
  function skyline() {
    return '<svg class="skyline" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + DEFS +
      '<rect width="1200" height="360" fill="url(#skyEve)"/><circle cx="930" cy="140" r="60" fill="#ffd27a" opacity=".85"/>' +
      houses(-20, 300, 7, 'sky1', 1) + townHall(520, 300) + houses(700, 300, 7, 'sky2', 1) +
      '<rect y="300" width="1200" height="60" fill="#1d2b4a"/><path d="M0 318h1200M0 338h1200" stroke="#ffd27a" stroke-opacity=".3" stroke-width="3" stroke-dasharray="30 40"/></svg>';
  }

  /* ---------- city map ---------- */
  function map() {
    const G = PQ.G;
    const pins = PQ.World.locations.map((l) => {
      const open = G.locationUnlocked(l.id);
      const playable = l.chapter === 1;
      const active = playable && open && PQ.Missions.list.some((m) => m.loc === l.id && G.missionUnlocked(m) && !G.mission(m.id).done);
      const cls = 'pin' + (open ? ' open' : ' locked') + (active ? ' active' : '');
      const label = U.esc(l.name);
      return '<g class="' + cls + '" data-act="loc" data-id="' + l.id + '" tabindex="0" role="button" aria-label="' + label + (open ? '' : ' (locked)') + '" transform="translate(' + l.x + ',' + l.y + ')">' +
        (active ? '<circle r="26" class="pulse"/>' : '') +
        '<circle r="17" class="pin-dot"/>' +
        (open ? '<circle r="6" class="pin-core"/>' : '<path d="M-5 -1h10v8h-10zM-3 -1v-3a3 3 0 0 1 6 0v3" class="pin-lock"/>') +
        '<text y="34" class="pin-label">' + label + '</text>' +
        (playable ? '' : '<text y="49" class="pin-sub">Rozdział ' + l.chapter + '</text>') + '</g>';
    }).join('');
    return '<svg class="map-svg" viewBox="0 0 1000 640" role="group" aria-label="Map of Wrocław">' +
      '<rect width="1000" height="640" class="m-land"/>' +
      '<path d="M0 470 C140 440 220 470 330 450" class="m-road"/><path d="M330 450 C420 430 520 440 640 470 S840 520 1000 500" class="m-road"/>' +
      '<path d="M560 640 C560 560 540 500 530 420" class="m-road"/><path d="M200 200 C300 260 420 280 520 300 S760 330 1000 300" class="m-road thin"/>' +
      '<path d="M380 400 C360 330 400 270 500 262 C600 256 690 290 690 360 C690 430 620 470 520 468 C440 466 395 440 380 400z" class="m-old"/>' +
      '<path d="M372 410 C340 330 390 252 500 246 C610 240 712 286 706 368" class="m-moat"/>' +
      '<path d="M0 150 C120 140 220 190 330 205 C430 220 470 230 540 205 C640 170 700 120 800 120 C880 120 940 100 1000 90" class="m-river"/>' +
      '<path d="M420 214 C450 206 490 206 520 212 C500 224 450 226 420 214z" class="m-island"/>' +
      '<path d="M760 136 C800 120 850 126 870 140 C840 160 790 160 760 136z" class="m-island"/>' +
      '<circle cx="250" cy="560" r="50" class="m-park"/><circle cx="880" cy="250" r="60" class="m-park"/><circle cx="160" cy="300" r="40" class="m-park"/>' +
      '<text x="70" y="128" class="m-water">Odra</text>' + pins + '</svg>';
  }

  PQ.Art = {
    icon, avatar, scene, skyline, map,
    youLooks: [
      { skin: '#e8b996', hair: '#2a1d17', style: 'short', top: '#2446a8' },
      { skin: '#d39b72', hair: '#120d0b', style: 'long', top: '#e0362c' },
      { skin: '#f3cdb0', hair: '#a0522d', style: 'curly', top: '#1f8a70' },
      { skin: '#c68863', hair: '#1c1410', style: 'bald', top: '#f0a202', extra: 'beard' },
      { skin: '#eec1a0', hair: '#d9a441', style: 'bun', top: '#7a2e8e', extra: 'glasses' },
      { skin: '#8d5a3b', hair: '#120d0b', style: 'short', top: '#1b1d24', extra: 'glasses' }
    ]
  };
})();
