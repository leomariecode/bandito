/* Bandito · Noël : décors (neige, guirlande, bandeau) et lutins en 3D qui fêtent les succès.
   Indépendant du reste du site : observe #app et réagit aux éléments .fb.ok (bonne réponse),
   .fb.ko (erreur) et .score (écran de fin de session). Illustrations originales en SVG. */
(function () {
  'use strict';
  const app = document.getElementById('app');
  if (!app) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.innerWidth <= 820;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- Le lutin : couches SVG posées à différentes profondeurs ----------
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <radialGradient id="nl-skin" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fbdcc0"/><stop offset="1" stop-color="#e5a985"/></radialGradient>
    <radialGradient id="nl-beard" cx="40%" cy="25%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ebe0"/><stop offset="1" stop-color="#d9cfbf"/></radialGradient>
    <radialGradient id="nl-nose" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffb3a2"/><stop offset="1" stop-color="#d9675b"/></radialGradient>
    <linearGradient id="nl-shade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <radialGradient id="nl-pom" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ddd3c4"/></radialGradient>
  </defs></svg>`;

  const PARTS = {
    boots: `<ellipse cx="80" cy="222" rx="21" ry="10" fill="#3b2618"/><ellipse cx="120" cy="222" rx="21" ry="10" fill="#3b2618"/>
            <ellipse cx="76" cy="218" rx="8" ry="3" fill="#fff" fill-opacity=".15"/><ellipse cx="116" cy="218" rx="8" ry="3" fill="#fff" fill-opacity=".15"/>`,
    body: `<rect x="58" y="136" width="84" height="88" rx="34" style="fill:var(--tunic,#1d6b45)"/>
           <rect x="58" y="136" width="84" height="88" rx="34" fill="url(#nl-shade)"/>
           <rect x="58" y="190" width="84" height="12" fill="#5a3a26"/>
           <rect x="91" y="187" width="18" height="18" rx="3" fill="none" stroke="#e8b04a" stroke-width="4"/>`,
    arms: `<path d="M68 150 Q48 126 38 100" style="stroke:var(--tunic,#1d6b45)" stroke-width="17" stroke-linecap="round" fill="none"/>
           <path d="M132 150 Q152 126 162 100" style="stroke:var(--tunic,#1d6b45)" stroke-width="17" stroke-linecap="round" fill="none"/>
           <circle cx="37" cy="95" r="10" fill="url(#nl-skin)"/><circle cx="163" cy="95" r="10" fill="url(#nl-skin)"/>`,
    face: `<circle cx="100" cy="96" r="31" fill="url(#nl-skin)"/>
           <circle cx="80" cy="102" r="7" fill="#f08a7a" fill-opacity=".45"/><circle cx="120" cy="102" r="7" fill="#f08a7a" fill-opacity=".45"/>`,
    eyes: `<path d="M82 93 q6 -8 12 0" stroke="#2a1d17" stroke-width="3.4" fill="none" stroke-linecap="round"/>
           <path d="M106 93 q6 -8 12 0" stroke="#2a1d17" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    beard: `<path d="M64 98 C58 152 82 190 100 202 C118 190 142 152 136 98 C124 118 76 118 64 98 Z" fill="url(#nl-beard)"/>
            <path d="M90 130 q4 24 2 44 M110 130 q-4 24 -2 44" stroke="#d7cdbd" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M86 140 q14 14 28 0" stroke="#8f1d26" stroke-width="3.5" fill="#b8262f" stroke-linecap="round"/>`,
    nose: `<ellipse cx="89" cy="113" rx="13" ry="7" fill="#efe8dc"/><ellipse cx="111" cy="113" rx="13" ry="7" fill="#efe8dc"/>
           <circle cx="100" cy="105" r="9" fill="url(#nl-nose)"/><circle cx="97" cy="102" r="2.4" fill="#fff" fill-opacity=".7"/>`,
    hat: `<path d="M66 80 C64 40 98 10 140 14 C160 16 170 34 164 52 C152 36 134 38 128 48 C132 58 136 70 134 80 Z" style="fill:var(--hat,#c22f37)"/>
          <path d="M66 80 C64 40 98 10 140 14 C160 16 170 34 164 52 C152 36 134 38 128 48 C132 58 136 70 134 80 Z" fill="url(#nl-shade)"/>
          <path d="M80 72 C82 46 100 28 122 22" stroke="#fff" stroke-opacity=".25" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    brim: `<rect x="58" y="71" width="84" height="18" rx="9" fill="url(#nl-pom)"/>`,
    pom: `<circle cx="164" cy="55" r="11" fill="url(#nl-pom)"/>`,
  };
  // profondeur de chaque couche (px) : la rotation 3D crée l'effet de volume
  const DEPTH = [['pom', -6], ['boots', -2], ['body', 0], ['arms', 6], ['hat', 8], ['face', 12], ['eyes', 15], ['brim', 16], ['beard', 20], ['nose', 28]];
  const OUTFITS = [
    { hat: '#c22f37', tunic: '#1d6b45' },
    { hat: '#1d6b45', tunic: '#b8262f' },
    { hat: '#d99a2b', tunic: '#2a4f8f' },
  ];

  function elf3d(outfit, bubble) {
    const o = outfit || OUTFITS[0];
    const layers = DEPTH.map(([k, z]) =>
      `<svg class="layer" viewBox="0 0 200 240" style="transform:translateZ(${z}px)" aria-hidden="true">${PARTS[k]}</svg>`).join('');
    return `<div class="elf3d" style="--hat:${o.hat};--tunic:${o.tunic}">
      ${bubble ? `<div class="elf-bubble">${bubble}</div>` : ''}
      <div class="rig"><div class="shadow"></div>${layers}</div></div>`;
  }
  function elfFlat(outfit, cls) {
    const o = outfit || OUTFITS[0];
    return `<svg class="${cls || ''}" viewBox="0 0 200 240" style="--hat:${o.hat};--tunic:${o.tunic}" aria-hidden="true">
      ${DEPTH.map(([k]) => PARTS[k]).join('')}</svg>`;
  }

  // ---------- Neige (canvas léger, s'arrête quand l'onglet est caché) ----------
  function startSnow() {
    if (reduce) return;
    const c = document.createElement('canvas');
    c.id = 'noel-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(c, document.body.firstChild);
    const ctx = c.getContext('2d');
    let w, h, dpr, flakes = [], raf = 0, last = 0;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = c.width = Math.round(innerWidth * dpr);
      h = c.height = Math.round(innerHeight * dpr);
      const n = isMobile() ? 26 : 44;
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: (0.8 + Math.random() * 2.2) * dpr,
        s: (12 + Math.random() * 26) * dpr, d: Math.random() * 6.28, a: .35 + Math.random() * .5,
      }));
    }
    function frame(t) {
      const dt = Math.min(50, t - (last || t)) / 1000; last = t;
      ctx.clearRect(0, 0, w, h);
      const dark = matchMedia('(prefers-color-scheme: dark)').matches;
      for (const f of flakes) {
        f.y += f.s * dt; f.d += dt * .8;
        const x = f.x + Math.sin(f.d) * 10 * dpr;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.fillStyle = dark ? `rgba(255,255,255,${f.a})` : `rgba(196,160,120,${f.a * .55})`;
        ctx.arc(x, f.y, f.r, 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    resize();
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(raf); last = 0;
      if (!document.hidden) raf = requestAnimationFrame(frame);
    });
    raf = requestAnimationFrame(frame);
  }

  // ---------- Guirlande, bandeau d'accueil, décor de la barre latérale ----------
  function garland() {
    const colors = ['#d63a42', '#f0b93f', '#2e9a66', '#5aa9e6'];
    let bulbs = '';
    for (let i = 0; i < 24; i++) {
      const x = 2 + i * (96 / 23), seg = (x % 25) / 25, y = 6 + 22 * 4 * seg * (1 - seg) * .5;
      bulbs += `<i class="bulb" style="left:${x}%;top:${y}px;--c:${colors[i % 4]}"></i>`;
    }
    return `<div class="noel-garland" aria-hidden="true"><svg viewBox="0 0 100 46" preserveAspectRatio="none">
      <path d="M0 6 Q12.5 28 25 6 T50 6 T75 6 T100 6" stroke="#6b5240" stroke-width="1.5" fill="none" vector-effect="non-scaling-stroke"/></svg>${bulbs}</div>`;
  }

  const LINES = [
    'Un mot par jour, et l\'hiver passe plus vite.',
    'Les lutins ne fabriquent pas les jouets en scrollant. Toi non plus, ton A2.',
    'Quinze minutes, le temps qu\'un chocolat chaud refroidisse. Au travail !',
    'Chaque jour de série est une ampoule de plus sur la guirlande.',
    'L\'espagnol, c\'est comme un sapin : ça pousse lentement, mais ça dure.',
    '¡Ánimo! Toute l\'équipe de l\'atelier croit en toi.',
    'Une rédaction de 80 mots, et une médaille de plus au sapin.',
  ];
  function daysToChristmas() {
    const now = new Date(), y = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
    const xmas = new Date(y, 11, 25), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((xmas - today) / 864e5);
  }
  function banner() {
    const d = daysToChristmas();
    const line = LINES[Math.floor(Date.now() / 864e5) % LINES.length];
    const count = d === 0 ? '<strong>🎄</strong><span>Joyeux Noël</span>' : `<strong>J-${d}</strong><span>avant Noël</span>`;
    return `<div class="noel-banner">${elfFlat(OUTFITS[0], 'elf-mini')}
      <div><b>L'atelier des lutins est ouvert</b><p>${line}</p></div>
      <div class="count">${count}</div></div>`;
  }
  function navArt() {
    const tree = (x, s) => `<g transform="translate(${x} ${100 - 60 * s}) scale(${s})"><path d="M30 0 L52 34 L40 34 L58 60 L2 60 L20 34 L8 34 Z" fill="#0b3324"/><path d="M14 34 h32 M8 60 h44" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><rect x="26" y="60" width="8" height="8" fill="#4a2f1f"/></g>`;
    return `<div class="noel-nav-art" aria-hidden="true"><svg viewBox="0 0 200 130">
      ${tree(4, .8)}${tree(136, 1)}${tree(160, .6)}
      <path d="M0 108 Q50 88 100 104 T200 98 V130 H0 Z" fill="#f4efe6"/>
      <g transform="translate(64 34) scale(.36)">${DEPTH.map(([k]) => PARTS[k]).join('')}</g></svg></div>`;
  }

  function decorate() {
    if (!app.querySelector(':scope > .noel-garland')) app.insertAdjacentHTML('afterbegin', garland());
    const hub = app.querySelector(':scope > .subjects');
    if (hub && !app.querySelector('.noel-banner')) {
      const lead = app.querySelector(':scope > .lead');
      (lead || hub).insertAdjacentHTML(lead ? 'afterend' : 'beforebegin', banner());
    }
  }

  // ---------- Fêtes des lutins ----------
  const PRAISE_ES = ['¡Olé!', '¡Muy bien!', '¡Perfecto!', '¡Genial!', 'Bravo !', '¡Eso es!'];
  const PRAISE_FR = ['Bravo !', 'Exact !', 'Bien joué !', 'Parfait !', 'Les lutins applaudissent !', 'Excellent !'];
  const praise = () => pick(location.hash.startsWith('#/cours') ? PRAISE_FR : PRAISE_ES);

  function sparks(el) {
    if (reduce || !el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + Math.min(r.width, 260) / 2, cy = r.top + r.height / 2;
    const cols = ['#e8b04a', '#d63a42', '#2e9a66', '#fff2c4'];
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('i');
      const a = (i / 12) * 6.283, d = 40 + Math.random() * 50;
      s.className = 'noel-spark';
      s.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${cols[i % 4]}`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }

  let popEl = null, popTimer = 0;
  function pop(text) {
    if (popEl) popEl.remove();
    clearTimeout(popTimer);
    popEl = document.createElement('div');
    popEl.className = 'noel-pop';
    popEl.setAttribute('aria-hidden', 'true');
    popEl.innerHTML = elf3d(pick(OUTFITS), text);
    document.body.appendChild(popEl);
    const el = popEl;
    popTimer = setTimeout(() => { el.remove(); if (popEl === el) popEl = null; }, 2000);
  }

  function confetti(host, n) {
    if (reduce) return;
    const kinds = ['gift', 'star', 'star', 'flake'], cols = ['#d63a42', '#2e9a66', '#e8b04a', '#5aa9e6', '#f6efe3'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i');
      c.className = 'noel-confetti ' + pick(kinds);
      c.style.cssText = `left:${Math.random() * 100}%;--c:${pick(cols)};--t:${2.4 + Math.random() * 2}s;--dx:${(Math.random() - .5) * 160}px;--r:${(Math.random() - .5) * 1080}deg;animation-delay:${Math.random() * 1.2}s`;
      host.appendChild(c);
    }
  }

  let party = null;
  function celebrate(title, sub, size) {
    if (party) party.remove();
    const p = document.createElement('div');
    p.className = 'noel-party' + (size === 1 ? ' solo' : '');
    p.setAttribute('role', 'status');
    const troupe = size === 1 ? `<div>${elf3d(OUTFITS[0])}</div>`
      : OUTFITS.map(o => `<div>${elf3d(o)}</div>`).join('');
    p.innerHTML = `<div class="stage"><p class="title">${title}</p><p class="sub">${sub}</p>
      <div class="troupe">${troupe}</div></div><p class="hint">Touche pour continuer</p>`;
    if (size > 1) confetti(p, isMobile() ? 34 : 56);
    else if (size === 1 && sub && !/Courage/.test(title)) confetti(p, 14);
    document.body.appendChild(p);
    party = p;
    const close = () => { if (!p.isConnected) return; p.classList.add('out'); setTimeout(() => p.remove(), 400); if (party === p) party = null; };
    p.addEventListener('click', close);
    document.addEventListener('keydown', function k() { close(); document.removeEventListener('keydown', k, true); }, { capture: true, once: true });
    setTimeout(close, size > 1 ? 4200 : 3000);
  }

  // ---------- Détection des succès ----------
  let streak = 0, lastOk = '', lastOkAt = 0, lastScore = '', lastScoreAt = 0;
  function onOk(fb) {
    const key = fb.textContent + '|' + (app.querySelector('.q-prompt, .cq')?.textContent || '');
    const now = Date.now();
    if (key === lastOk && now - lastOkAt < 10000) return;
    lastOk = key; lastOkAt = now;
    streak++;
    sparks(fb);
    if (streak > 0 && streak % 10 === 0) celebrate(`${streak} d'affilée !`, 'Les lutins n\'en reviennent pas. Continue comme ça !', 3);
    else if (streak > 0 && streak % 5 === 0) pop(`${streak} d'affilée ! 🔥`);
    else pop(praise());
  }
  function onScore(el) {
    const txt = el.textContent.trim(), now = Date.now();
    if (txt === lastScore && now - lastScoreAt < 10000) return;
    lastScore = txt; lastScoreAt = now;
    let pct = null, m;
    if ((m = txt.match(/(\d+)\s*%/))) pct = +m[1];
    else if ((m = txt.match(/(\d+)\s*\/\s*(\d+)/)) && +m[2]) pct = Math.round(100 * m[1] / m[2]);
    if (pct == null) return;
    streak = 0;
    if (popEl) popEl.remove();
    if (pct >= 80) celebrate('Quel travail !', `${txt} · toute la troupe danse pour toi`, 3);
    else if (pct >= 50) celebrate('Joli progrès !', `${txt} · encore un tour et c'est dans la poche`, 1);
    else celebrate('Courage !', 'Refais les questions ratées : les lutins t\'attendent.', 1);
  }

  function scan(node) {
    if (node.nodeType !== 1) return;
    const fbOk = node.matches('.fb.ok') ? node : node.querySelector('.fb.ok');
    if (fbOk) onOk(fbOk);
    else if (node.matches('.fb.ko') || node.querySelector('.fb.ko')) streak = 0;
    const sc = node.matches('.score') ? node : node.querySelector('.score');
    if (sc) onScore(sc);
  }

  // Cartes mémo : « Je savais » compte comme une bonne réponse.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-card="1"]');
    if (b) { sparks(b); streak++; pop(streak % 5 === 0 ? `${streak} d'affilée ! 🔥` : praise()); }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === '2' && document.querySelector('.flash.flipped [data-card="1"]') && !/input|textarea/i.test(e.target.tagName)) { streak++; pop(praise()); }
  }, true);

  // ---------- Démarrage ----------
  document.body.insertAdjacentHTML('afterbegin', DEFS);
  const nav = document.querySelector('.nav');
  if (nav && !nav.querySelector('.noel-nav-art')) nav.insertAdjacentHTML('beforeend', navArt());
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = '#17573d';
  startSnow();
  decorate();
  new MutationObserver(muts => {
    let changed = false;
    for (const m of muts) for (const n of m.addedNodes) {
      if (n.nodeType !== 1 || (n.className && /noel-/.test(n.className))) continue;
      changed = true;
      scan(n);
    }
    if (changed) decorate();
  }).observe(app, { childList: true, subtree: true });

  window.BanditoNoel = { celebrate, pop, sparks }; // pour essayer depuis la console
})();
