/* Parcours A2 : compréhension et expression écrites.
   12 unités (js/a2/unites-*.js) ; chaque unité a une fiche, une lecture, un texte à trous,
   des phrases à remettre dans l'ordre et une rédaction guidée. Plus un examen blanc type DELE A2.

   Format d'une unité (A2_UNITS.push({...})) :
   - id (stable, sert à la sauvegarde), titre (es), fr, ico, objectifs[], liens [[href, libellé]], fiche (HTML)
   - vocab : [[espagnol, français]] (peut être ajouté à la révision du vocabulaire)
   - lecture : { titre, genre, texte, qcm: [[question, [bonne, leurre, leurre], justification]],
                 vf: [[affirmation, true|false, justification]], glossaire: [[es, fr]] }
   - trous : { titre, consigne, texte, pourquoi: { réponse: explication } }
       dans texte, [[réponse|variante;indice]] = un trou (la première réponse est celle affichée en correction)
   - ordre : [[phrase espagnole, traduction]]
   - expression : { genre, consigne (es), fr, min, max, points: [[libellé, regex, 'raw'?]], utiles[], modele }
       regex testée sur le texte sans accents, en minuscules ; avec 'raw', sur le texte avec accents (drapeau u). */

const A2_UNITS = [];
const A2_STEPS = [['fiche', 'Fiche', '☰'], ['lecture', 'Lecture', '📖'], ['trous', 'Texte à trous', '✎'], ['ordre', 'Ordre des mots', '⇄'], ['expression', 'Rédaction', '✍']];
const A2_PASS = 70; // % pour valider une activité

function a2State() {
  if (!S.a2) S.a2 = { u: {}, exams: [] };
  return S.a2;
}
function a2Unit(id) {
  const st = a2State();
  return st.u[id] || (st.u[id] = {});
}
// Les activités A2 comptent dans l'activité du jour (série, graphique des 7 jours).
function a2Log(ok, total) {
  for (let i = 0; i < total; i++) logDay(i < ok);
  saveState();
}
function a2Emit(type, detail) {
  document.dispatchEvent(new CustomEvent('bandito:event', { detail: Object.assign({ type }, detail) }));
}
// Étapes validées d'une unité (sur 4 : lecture, trous, ordre, rédaction).
function a2Done(id) {
  const u = a2Unit(id);
  return {
    lecture: (u.lecture || 0) >= A2_PASS,
    trous: (u.trous || 0) >= A2_PASS,
    ordre: (u.ordre || 0) >= A2_PASS,
    expression: !!(u.expr && u.expr.length),
  };
}
function a2UnitPct(id) {
  const d = a2Done(id);
  return Math.round(100 * Object.values(d).filter(Boolean).length / 4);
}
function a2GlobalPct() {
  if (!A2_UNITS.length) return 0;
  return Math.round(A2_UNITS.reduce((s, u) => s + a2UnitPct(u.id), 0) / A2_UNITS.length);
}
function a2UnitsComplete() { return A2_UNITS.filter(u => a2UnitPct(u.id) === 100).length; }

// Comparaison tolérante d'un trou : casse, espaces, ponctuation ; accents signalés.
function a2Norm(s) { return cleanText(s).replace(/\s+/g, ' '); }
function a2CheckGap(input, answers) {
  const inp = a2Norm(input);
  if (!inp) return { ok: false, empty: true };
  const all = answers.map(a2Norm);
  if (all.includes(inp)) return { ok: true };
  if (all.some(a => stripAccents(a) === stripAccents(inp))) return { ok: true, accent: true };
  return { ok: false, near: all.some(a => a.length >= 4 && levenshtein(stripAccents(a), stripAccents(inp)) === 1) };
}
function a2Paras(text) {
  return text.trim().split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
}
function ring(pct, size, label) {
  const r = 15.9, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 36 36" width="${size}" height="${size}" role="img" aria-label="${label || pct + ' %'}">
    <circle cx="18" cy="18" r="${r}" class="ring-bg"/>
    ${pct ? `<circle cx="18" cy="18" r="${r}" class="ring-fg" stroke-dasharray="${c * pct / 100} ${c}" transform="rotate(-90 18 18)"/>` : ''}
    <text x="18" y="21.5" text-anchor="middle">${pct}%</text></svg>`;
}

// ---------- Accueil du parcours ----------
function viewA2(id, tab) {
  if (id === 'examen') return viewA2Exam();
  const u = A2_UNITS.find(x => x.id === id);
  if (u) return viewA2Unit(u, tab);
  const pct = a2GlobalPct(), done = a2UnitsComplete();
  const nextU = A2_UNITS.find(x => a2UnitPct(x.id) < 100);
  const exams = a2State().exams;
  const best = exams.length ? Math.max(...exams.map(e => e.score)) : null;
  app.innerHTML = `
    <h1>Objectif A2<small>Comprensión y expresión escritas</small></h1>
    <p class="lead">12 unités pour lire et écrire comme un A2 : lettres, annonces, articles, récits. Chaque unité a sa fiche, une lecture, un texte à trous, des phrases à reconstruire et une rédaction guidée.</p>
    <section class="card hero a2-hero">
      <div class="a2-hero-ring">${ring(pct, 96, `Parcours A2 : ${pct} %`)}</div>
      <div class="grow">
        <h2>Ton parcours</h2>
        <p><strong>${done} / ${A2_UNITS.length}</strong> unités terminées${best != null ? ` · meilleur examen blanc : <strong>${best} %</strong>` : ''}.</p>
        ${nextU ? `<a class="btn primary" href="#/a2/${nextU.id}">${a2UnitPct(nextU.id) ? 'Continuer' : 'Commencer'} : ${esc(nextU.titre)} →</a>` : '<p>¡Enhorabuena! Tout le parcours est fait. Passe l\'examen blanc pour te tester.</p>'}
      </div>
    </section>
    <div class="a2-units">${A2_UNITS.map((x, i) => {
      const d = a2Done(x.id), p = a2UnitPct(x.id);
      return `<a class="a2-unit${p === 100 ? ' done' : ''}" href="#/a2/${x.id}">
        <span class="a2-num">${i + 1}</span>
        <span class="a2-ico" aria-hidden="true">${x.ico}</span>
        <span class="a2-body"><span class="a2-title">${esc(x.titre)}</span><span class="a2-fr">${esc(x.fr)}</span>
          <span class="a2-dots" aria-label="${p} % fait">${['lecture', 'trous', 'ordre', 'expression'].map(k => `<i class="${d[k] ? 'on' : ''}" title="${A2_STEPS.find(s => s[0] === k)[1]}"></i>`).join('')}</span></span>
        </a>`;
    }).join('')}</div>
    <section class="card"><div class="row between"><div class="grow"><h2>Examen blanc A2</h2>
      <p class="muted">Comme le DELE A2 : deux lectures avec questions, un texte à trous et une rédaction de 60 à 80 mots. Compte environ 1 h 15.</p></div>
      <a class="btn primary" href="#/a2/examen">Commencer →</a></div></section>
    <section class="card"><details><summary><strong>Ce que veut dire « niveau A2 » à l'écrit</strong></summary>
      <ul>
        <li><strong>Lire</strong> : comprendre des textes courts et simples sur la vie de tous les jours (lettres personnelles, annonces, menus, horaires, consignes, articles courts) et y trouver une information précise.</li>
        <li><strong>Écrire</strong> : rédiger des notes et des messages simples, une lettre personnelle pour remercier ou s'excuser, décrire sa famille, ses conditions de vie, ses études, raconter des activités passées, avec des connecteurs simples (y, pero, porque, después).</li>
        <li><strong>Grammaire attendue</strong> : présent (y compris irréguliers), passé composé, passé simple et imparfait pour raconter, futur proche, gustar, comparatifs, ser / estar, impératif simple.</li>
      </ul>
      <p class="muted small">D'après les descripteurs du Cadre européen (CECRL) et la structure du DELE A2 de l'Instituto Cervantes.</p>
    </details></section>`;
  app.onclick = null;
}

// ---------- Une unité ----------
function viewA2Unit(u, tab) {
  tab = A2_STEPS.some(s => s[0] === tab) ? tab : 'fiche';
  const idx = A2_UNITS.indexOf(u), d = a2Done(u.id), st = a2Unit(u.id);
  const prev = A2_UNITS[idx - 1], next = A2_UNITS[idx + 1];
  const badge = k => k === 'fiche' ? '' : d[k] ? '<span class="tick">✓</span>' : '';
  app.innerHTML = `
    <p class="crumbs"><a href="#/a2">← Objectif A2</a></p>
    <h1><span class="a2-h-ico">${u.ico}</span> ${esc(u.titre)}<small>Unité ${idx + 1} · ${esc(u.fr)}</small></h1>
    <div class="tabs" role="tablist">${A2_STEPS.map(([k, label]) =>
      `<button role="tab" data-tab="${k}" class="${k === tab ? 'on' : ''}">${label}${badge(k)}</button>`).join('')}</div>
    <div id="a2-pane"></div>
    <nav class="a2-pager">${prev ? `<a href="#/a2/${prev.id}">← ${esc(prev.titre)}</a>` : '<span></span>'}${next ? `<a href="#/a2/${next.id}">${esc(next.titre)} →</a>` : ''}</nav>`;
  const pane = app.querySelector('#a2-pane');
  const go = k => { location.hash = `#/a2/${u.id}/${k}`; };
  app.onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) go(t.dataset.tab);
    const nx = e.target.closest('[data-next-step]');
    if (nx) go(nx.dataset.nextStep);
  };
  const after = k => {
    const i = A2_STEPS.findIndex(s => s[0] === k);
    return A2_STEPS[i + 1] ? `<button class="btn" data-next-step="${A2_STEPS[i + 1][0]}">Étape suivante : ${A2_STEPS[i + 1][1]} →</button>` : '';
  };

  if (tab === 'fiche') {
    const inList = u.vocab.filter(([es]) => S.words.some(w => w.es === es)).length;
    pane.innerHTML = `
      <section class="card"><h2>Objectifs de l'unité</h2><ul class="a2-goals">${u.objectifs.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
        ${u.liens && u.liens.length ? `<p class="muted small">Pour aller plus loin : ${u.liens.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join(' · ')}</p>` : ''}</section>
      ${u.fiche}
      <section class="card"><div class="row between"><h2>Vocabulaire de l'unité</h2>
        ${inList < u.vocab.length ? `<button class="btn small primary" data-act="add-vocab">+ Ajouter les ${u.vocab.length - inList} mots à ma révision</button>` : '<span class="badge ok">✓ Dans ta révision</span>'}</div>
        <div class="a2-vocab">${u.vocab.map(([es, fr]) => `<div><span class="es">${esc(es)}</span>${sayBtn(es)}<span class="fr">${esc(fr)}</span></div>`).join('')}</div>
      </section>
      <p style="text-align:center">${after('fiche')}</p>`;
    pane.onclick = e => {
      if (!e.target.closest('[data-act="add-vocab"]')) return;
      const list = `A2 · ${u.titre}`;
      u.vocab.forEach(([es, fr], i) => {
        if (S.words.some(w => w.es === es)) return;
        const id = `a2-${u.id}-${i}`;
        S.words.push({ id, list, es, fr, note: '' });
        if (!S.seeded.includes(id)) S.seeded.push(id);
      });
      saveState();
      a2Emit('a2-vocab', { unit: u.id });
      viewA2Unit(u, 'fiche');
    };
  } else if (tab === 'lecture') {
    mountReading(pane, u.lecture, {
      best: st.lecture,
      onDone: pct => { st.lecture = Math.max(st.lecture || 0, pct); saveState(); a2Emit('a2-lecture', { unit: u.id, pct }); },
      footer: after('lecture'),
    });
  } else if (tab === 'trous') {
    mountGaps(pane, u.trous, {
      best: st.trous,
      onDone: pct => { st.trous = Math.max(st.trous || 0, pct); saveState(); a2Emit('a2-trous', { unit: u.id, pct }); },
      footer: after('trous'),
    });
  } else if (tab === 'ordre') {
    mountOrder(pane, u.ordre, {
      best: st.ordre,
      onDone: pct => { st.ordre = Math.max(st.ordre || 0, pct); saveState(); a2Emit('a2-ordre', { unit: u.id, pct }); },
      footer: after('ordre'),
    });
  } else {
    mountWriting(pane, u.expression, {
      key: u.id, history: st.expr || [],
      onDone: rec => { (st.expr = st.expr || []).push(rec); saveState(); a2Emit('a2-expression', { unit: u.id, rec }); },
    });
  }
}

// ---------- Lecture : texte + QCM (3 choix) + vrai / faux justifié ----------
function mountReading(el, L, o) {
  const qcm = L.qcm.map(([q, c, why]) => ({ q, why, good: c[0], choices: shuffle(c) }));
  el.innerHTML = `
    <div class="a2-read">
      <article class="card doc" data-genre="${esc(L.genre)}">
        <p class="doc-genre">${esc(L.genre)}</p>
        <h2 class="doc-title">${esc(L.titre)}${sayBtn(L.texte.slice(0, 600))}</h2>
        <div class="doc-text" lang="es">${a2Paras(L.texte)}</div>
        ${L.glossaire && L.glossaire.length ? `<details class="gloss"><summary>Petit lexique</summary><ul>${L.glossaire.map(([a, b]) => `<li><span class="es">${esc(a)}</span> : ${esc(b)}</li>`).join('')}</ul></details>` : ''}
      </article>
      <form class="card a2-qs" autocomplete="off">
        <h2>Questions</h2>
        <p class="muted small">Choisis la bonne réponse (une seule), puis dis si chaque phrase est vraie ou fausse.${o.best != null ? ` Meilleur score : <strong>${o.best} %</strong>.` : ''}</p>
        <ol class="qlist">${qcm.map((x, i) => `<li data-q="${i}"><p class="q">${esc(x.q)}</p>
          ${x.choices.map((c, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${'abc'[j]})</span> ${esc(c)}</label>`).join('')}
          <p class="why" hidden></p></li>`).join('')}</ol>
        <h3>¿Verdadero o falso?</h3>
        <ol class="qlist vf" start="${qcm.length + 1}">${L.vf.map(([s], i) => `<li data-vf="${i}"><p class="q">${esc(s)}</p>
          <div class="vf-btns"><label class="opt pill"><input type="radio" name="vf${i}" value="1"> Verdadero</label><label class="opt pill"><input type="radio" name="vf${i}" value="0"> Falso</label></div>
          <p class="why" hidden></p></li>`).join('')}</ol>
        <div class="a2-result" aria-live="polite"></div>
        <div class="quiz-actions"><button class="btn primary" data-act="check">Corriger</button></div>
      </form>
    </div>
    <p style="text-align:center">${o.footer || ''}</p>`;
  const form = el.querySelector('form');
  let checked = false;
  form.onsubmit = e => e.preventDefault();
  el.onclick = e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    e.preventDefault();
    if (b.dataset.act === 'retry') return mountReading(el, L, Object.assign({}, o, { best: Math.max(o.best || 0, o._last || 0) }));
    if (checked) return;
    const missing = [];
    qcm.forEach((x, i) => { if (!form.querySelector(`[name=q${i}]:checked`)) missing.push(i + 1); });
    L.vf.forEach((x, i) => { if (!form.querySelector(`[name=vf${i}]:checked`)) missing.push(qcm.length + i + 1); });
    if (missing.length && !b.dataset.force) {
      el.querySelector('.a2-result').innerHTML = `<p class="tip">Il te manque ${plural(missing.length, 'réponse', 'réponses')} (n° ${missing.join(', ')}). <button class="btn small" data-act="check" data-force="1">Corriger quand même</button></p>`;
      return;
    }
    checked = true;
    let ok = 0;
    qcm.forEach((x, i) => {
      const li = form.querySelector(`[data-q="${i}"]`), sel = form.querySelector(`[name=q${i}]:checked`);
      const good = sel && x.choices[+sel.value] === x.good;
      if (good) ok++;
      li.classList.add(good ? 'good' : 'bad');
      li.querySelectorAll('label').forEach((lab, j) => { if (x.choices[j] === x.good) lab.classList.add('right'); });
      const w = li.querySelector('.why'); w.hidden = false; w.innerHTML = `<span class="quote">« ${esc(x.why)} »</span>`;
    });
    L.vf.forEach(([, truth, why], i) => {
      const li = form.querySelector(`[data-vf="${i}"]`), sel = form.querySelector(`[name=vf${i}]:checked`);
      const good = sel && (sel.value === '1') === truth;
      if (good) ok++;
      li.classList.add(good ? 'good' : 'bad');
      const w = li.querySelector('.why'); w.hidden = false; w.innerHTML = `<strong>${truth ? 'Verdadero' : 'Falso'}</strong> — <span class="quote">« ${esc(why)} »</span>`;
    });
    form.querySelectorAll('input').forEach(i => { i.disabled = true; });
    const total = qcm.length + L.vf.length, pct = Math.round(100 * ok / total);
    o._last = pct;
    el.querySelector('.a2-result').innerHTML = resultBox(ok, total, pct);
    b.outerHTML = '<button class="btn" data-act="retry">Recommencer</button>';
    a2Log(ok, total);
    if (o.onDone) o.onDone(pct, ok, total);
  };
  return { grade: () => null };
}
function resultBox(ok, total, pct) {
  const msg = pct === 100 ? '¡Perfecto! Rien à redire.' : pct >= 80 ? '¡Muy bien! Niveau A2 atteint sur ce texte.' : pct >= A2_PASS ? '¡Bien! Activité validée.' : 'Relis le texte et les explications, puis recommence.';
  return `<div class="a2-score ${pct >= A2_PASS ? 'pass' : 'fail'}"><p class="score">${ok} / ${total}</p><p>${pct} % · ${msg}</p></div>`;
}

// ---------- Texte à trous ----------
function parseGaps(texte) {
  const gaps = [];
  const html = esc(texte).replace(/\[\[(.+?)\]\]/g, (_, inner) => {
    const raw = inner.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    const [ans, hint] = raw.split(';');
    const answers = ans.split('|').map(s => s.trim());
    const i = gaps.length;
    gaps.push({ answers, hint: (hint || '').trim() });
    const w = Math.max(4, Math.max(...answers.map(a => a.length)) + 2);
    return `<span class="gap" data-g="${i}"><input type="text" lang="es" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="width:${w}ch" aria-label="Trou ${i + 1}${hint ? ' : ' + esc(hint) : ''}">${hint ? `<small class="hint">${esc(hint)}</small>` : ''}</span>`;
  });
  return { gaps, html: html.split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('') };
}
function mountGaps(el, T, o) {
  const { gaps, html } = parseGaps(T.texte);
  el.innerHTML = `
    <section class="card gaptext">
      <h2>${esc(T.titre)}</h2>
      <p class="muted">${esc(T.consigne)}${o.best != null ? ` Meilleur score : <strong>${o.best} %</strong>.` : ''}</p>
      ${accentBar()}
      <div class="gap-body" lang="es">${html}</div>
      <div class="a2-result" aria-live="polite"></div>
      <div class="quiz-actions"><button class="btn primary" data-act="check">Corriger</button></div>
    </section>
    <p style="text-align:center">${o.footer || ''}</p>`;
  const inputs = [...el.querySelectorAll('.gap input')];
  let last = inputs[0];
  inputs.forEach((inp, i) => {
    inp.addEventListener('focus', () => { last = inp; });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); if (inputs[i + 1]) inputs[i + 1].focus(); else { const c = el.querySelector('[data-act="check"]'); if (c && !c.hidden) c.click(); } }
    });
  });
  bindAccents(el, () => last);
  let round = 0;
  el.onclick = e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'retry-wrong') {
      inputs.forEach(inp => { if (inp.parentNode.classList.contains('bad')) { inp.disabled = false; inp.value = ''; inp.parentNode.classList.remove('bad'); inp.parentNode.querySelector('.sol')?.remove(); } });
      el.querySelector('.a2-result').innerHTML = '';
      b.outerHTML = '<button class="btn primary" data-act="check">Corriger</button>';
      inputs.find(i => !i.disabled)?.focus();
      return;
    }
    if (b.dataset.act === 'reset') return mountGaps(el, T, o);
    if (b.dataset.act !== 'check') return;
    let ok = 0, accents = 0;
    const whys = [];
    gaps.forEach((g, i) => {
      const inp = inputs[i], wrap = inp.parentNode;
      if (inp.disabled) { if (wrap.classList.contains('good')) ok++; return; }
      const r = a2CheckGap(inp.value, g.answers);
      inp.disabled = true;
      wrap.classList.add(r.ok ? 'good' : 'bad');
      if (r.ok) { ok++; if (r.accent) { accents++; wrap.classList.add('accent'); inp.value = g.answers[0]; } }
      else wrap.insertAdjacentHTML('beforeend', `<span class="sol">${esc(g.answers[0])}</span>`);
      const why = T.pourquoi && (T.pourquoi[g.answers[0]] || T.pourquoi[g.answers[0].toLowerCase()]);
      if (why && !r.ok) whys.push(`<li><span class="es">${esc(g.answers[0])}</span> : ${esc(why)}</li>`);
    });
    round++;
    const pct = Math.round(100 * ok / gaps.length);
    const allWhy = Object.entries(T.pourquoi || {}).map(([a, w]) => `<li><span class="es">${esc(a)}</span> : ${esc(w)}</li>`);
    el.querySelector('.a2-result').innerHTML = resultBox(ok, gaps.length, pct) +
      (accents ? `<p class="tip">✓ ${plural(accents, 'réponse juste', 'réponses justes')} aux accents près : regarde la correction.</p>` : '') +
      (whys.length ? `<div class="card-sub"><h3>Pourquoi ?</h3><ul>${whys.join('')}</ul></div>`
        : allWhy.length ? `<details class="card-sub"><summary>Les points de grammaire du texte</summary><ul>${allWhy.join('')}</ul></details>` : '');
    const wrong = gaps.length - ok;
    b.outerHTML = wrong ? '<button class="btn primary" data-act="retry-wrong">Refaire les erreurs</button> <button class="btn" data-act="reset">Tout recommencer</button>'
      : '<button class="btn" data-act="reset">Recommencer</button>';
    // Seul le premier essai compte pour le score enregistré.
    if (round === 1) { a2Log(ok, gaps.length); if (o.onDone) o.onDone(pct, ok, gaps.length); }
  };
  return {
    grade() {
      let ok = 0;
      gaps.forEach((g, i) => { if (a2CheckGap(inputs[i].value, g.answers).ok) ok++; });
      return { ok, total: gaps.length };
    },
    reveal() { el.querySelector('[data-act="check"]')?.click(); },
  };
}

// ---------- Ordre des mots ----------
function a2Tokens(s) { return s.split(/\s+/).filter(Boolean); }
function mountOrder(el, items, o) {
  const list = shuffle(items);
  let i = 0, firstOk = 0, tries = 0;
  const missed = [];
  function draw() {
    if (i >= list.length) return finish();
    const [es, fr] = list[i];
    const toks = a2Tokens(es);
    let pool = shuffle(toks.map((t, k) => ({ t, k })));
    // Évite de proposer la phrase déjà dans l'ordre.
    if (pool.every((p, k) => p.k === k) && pool.length > 1) pool = pool.slice(1).concat(pool[0]);
    const built = [];
    tries = 0;
    el.innerHTML = `
      <section class="card quiz order">
        <div class="quiz-top"><div class="progress"><div style="width:${100 * i / list.length}%"></div></div><span class="count">${i + 1} / ${list.length}</span></div>
        <p class="q-label">Remets les mots dans l'ordre</p>
        <p class="q-sub fr-line">${esc(fr)}</p>
        <div class="slot" aria-live="polite"></div>
        <div class="chips"></div>
        <div class="feedback"></div>
        <div class="quiz-actions"><button class="btn ghost small" data-act="clear">Effacer</button><button class="btn primary" data-act="verify" disabled>Vérifier</button></div>
      </section>
      ${o.best != null ? `<p class="muted small" style="text-align:center">Meilleur score : ${o.best} %</p>` : ''}`;
    const slot = el.querySelector('.slot'), chips = el.querySelector('.chips');
    function render() {
      slot.innerHTML = built.map((p, k) => `<button class="chip in" data-out="${k}">${esc(p.t)}</button>`).join('') || '<span class="muted">Touche les mots dans le bon ordre…</span>';
      chips.innerHTML = pool.map((p, k) => `<button class="chip${built.includes(p) ? ' used' : ''}" data-in="${k}" ${built.includes(p) ? 'disabled' : ''}>${esc(p.t)}</button>`).join('');
      el.querySelector('[data-act="verify"]').disabled = built.length !== toks.length;
    }
    render();
    el.onclick = e => {
      const a = e.target.closest('[data-in]'), r = e.target.closest('[data-out]'), b = e.target.closest('[data-act]');
      if (a) { built.push(pool[+a.dataset.in]); render(); }
      else if (r) { built.splice(+r.dataset.out, 1); render(); }
      else if (b && b.dataset.act === 'clear') { built.length = 0; render(); }
      else if (b && b.dataset.act === 'next') { i++; draw(); }
      else if (b && b.dataset.act === 'verify') {
        const ans = built.map(p => p.t).join(' ');
        const good = a2Norm(ans) === a2Norm(es);
        tries++;
        if (good) {
          if (tries === 1) firstOk++;
          el.querySelector('.feedback').innerHTML = `<div class="fb ok"><div class="title">✓ ¡Correcto!</div><div class="sol">${esc(es)}${sayBtn(es)}</div></div>`;
          el.querySelector('.quiz-actions').innerHTML = '<button class="btn primary" data-act="next">Continuer →</button>';
          slot.classList.add('good');
          el.querySelector('[data-act="next"]').focus();
        } else if (tries >= 2) {
          missed.push(list[i]);
          el.querySelector('.feedback').innerHTML = `<div class="fb ko"><div class="title">✗ La bonne phrase :</div><div class="sol">${esc(es)}${sayBtn(es)}</div></div>`;
          el.querySelector('.quiz-actions').innerHTML = '<button class="btn primary" data-act="next">Continuer →</button>';
        } else {
          // Indique jusqu'où c'est juste.
          let k = 0;
          while (k < built.length && a2Norm(built[k].t) === a2Norm(toks[k])) k++;
          slot.querySelectorAll('.chip').forEach((c, j) => c.classList.add(j < k ? 'okc' : 'koc'));
          el.querySelector('.feedback').innerHTML = `<p class="tip">Pas tout à fait : ${k ? `les ${plural(k, 'premier mot est', 'premiers mots sont')} bien placé${k > 1 ? 's' : ''}` : 'le premier mot n\'est pas le bon'}. Encore un essai !</p>`;
        }
      }
    };
    keyHandler = e => { if (e.key === 'Enter') { const n = el.querySelector('[data-act="next"]'); if (n) { e.preventDefault(); n.click(); } } };
  }
  function finish() {
    keyHandler = null;
    const pct = Math.round(100 * firstOk / list.length);
    el.innerHTML = `<section class="card quiz">
        <p class="q-label">Ordre des mots — terminé</p>
        ${resultBox(firstOk, list.length, pct)}
        <p class="q-sub">bonnes phrases du premier coup</p>
        ${missed.length ? `<ul class="weak" style="text-align:left">${missed.map(([es, fr]) => `<li><span class="es">${esc(es)}</span><span class="muted">${esc(fr)}</span></li>`).join('')}</ul>` : ''}
        <div class="quiz-actions"><button class="btn" data-act="again">Recommencer</button>${o.footer || ''}</div>
      </section>`;
    el.onclick = e => { if (e.target.closest('[data-act="again"]')) mountOrder(el, items, Object.assign({}, o, { best: Math.max(o.best || 0, pct) })); };
    a2Log(firstOk, list.length);
    if (o.onDone) o.onDone(pct, firstOk, list.length);
  }
  draw();
}

// ---------- Rédaction guidée ----------
// Mots où l'oubli de l'accent (ou du ñ) est une faute presque à coup sûr.
const A2_ACCENTS = 'también después aquí allí ahí así además jamás adiós café sábado miércoles música película teléfono médico médica fácil difícil rápido rápida último última número árbol lápiz avión autobús habitación canción estación información lección televisión opinión días año años mañana español española españa niño niña niños pequeño pequeña montaña compañero compañera señor señora cumpleaños según país después crédito éxito simpático simpática tímido tímida móvil fútbol inglés francés alemán japonés estrés sofá está están estás estáis'.split(' ');
const A2_ACCENT_MAP = {};
A2_ACCENTS.forEach(w => { const f = stripAccents(w); if (f !== w) A2_ACCENT_MAP[f] = w; });
// « esta / este / estas » existent sans accent (démonstratifs) : on ne les signale pas.
['esta', 'estas'].forEach(w => delete A2_ACCENT_MAP[w]);

function a2Words(text) { return (text.match(/[\p{L}\d]+(?:['’-][\p{L}]+)*/gu) || []).length; }
function a2Review(text) {
  const out = [];
  const seen = new Set();
  (text.match(/\p{L}+/gu) || []).forEach(w => {
    const lw = w.toLowerCase();
    if (A2_ACCENT_MAP[lw] && !seen.has(lw)) { seen.add(lw); out.push(`<span class="es">${esc(w)}</span> → <span class="es">${esc(A2_ACCENT_MAP[lw])}</span>`); }
  });
  const sentences = text.split(/(?<=[.!?…])\s+|\n+/);
  if (sentences.some(s => s.includes('?') && !s.includes('¿'))) out.push('Une question doit commencer par <span class="es">¿</span>');
  if (sentences.some(s => s.includes('!') && !s.includes('¡'))) out.push('Une exclamation doit commencer par <span class="es">¡</span>');
  if (/\b(muy) (mucho|mucha|muchos|muchas)\b/i.test(text)) out.push('<span class="es">muy mucho</span> n\'existe pas : <span class="es">muchísimo</span> ou <span class="es">mucho</span>');
  if (/\bes (cansad|enferm|content|nervios|abiert|cerrad)/i.test(text)) out.push('État passager : <span class="es">está</span> cansado / enfermo / contento…');
  if (/\b(yo|tu|él|ella) (gusto|gustas)\b/i.test(text)) out.push('Avec gustar : <span class="es">me gusta</span>, <span class="es">te gusta</span>…');
  return out;
}
function a2PointTest(text, p) {
  try {
    if (p[2] === 'raw') return new RegExp(p[1], 'iu').test(text.toLowerCase());
    return new RegExp(p[1], 'i').test(stripAccents(text.toLowerCase()));
  } catch (e) { return false; }
}
const A2_CRITERIA = [
  ['tache', 'Tâche', 'J\'ai répondu à tous les points de la consigne.'],
  ['orga', 'Organisation', 'Mon texte a une salutation, des paragraphes et des connecteurs (y, pero, porque, después…).'],
  ['gram', 'Grammaire', 'Mes verbes sont au bon temps et bien conjugués, les accords sont justes.'],
  ['lexique', 'Vocabulaire', 'J\'utilise des mots variés et précis, sans répéter toujours les mêmes.'],
];
function mountWriting(el, E, o) {
  const draftKey = 'bandito.a2.draft.' + o.key;
  let draft = '';
  try { draft = localStorage.getItem(draftKey) || ''; } catch (e) { /* pas de stockage */ }
  el.innerHTML = `
    <div class="a2-write">
      <section class="card task">
        <p class="doc-genre">${esc(E.genre)} · ${E.min}–${E.max} mots</p>
        <p class="consigne" lang="es">${esc(E.consigne)}</p>
        <details><summary>Traduction de la consigne</summary><p class="muted">${esc(E.fr)}</p></details>
        <h3>Ta checklist</h3>
        <ul class="checklist">${E.points.map((p, i) => `<li data-p="${i}"><span class="box" aria-hidden="true"></span>${esc(p[0])}</li>`).join('')}</ul>
        <p class="muted small">Les cases se cochent seules quand Bandito repère l'élément dans ton texte.</p>
        <h3>Phrases utiles</h3>
        <div class="utiles">${E.utiles.map(u => `<button type="button" class="chip" data-ins="${esc(u)}">${esc(u)}</button>`).join('')}</div>
      </section>
      <section class="card editor">
        <textarea id="a2-text" lang="es" spellcheck="false" placeholder="Escribe aquí tu texto…" rows="12">${esc(draft)}</textarea>
        ${accentBar()}
        <div class="wc"><div class="wc-bar"><i></i><b style="left:${100 * E.min / (E.max * 1.25)}%"></b><b style="left:${100 * E.max / (E.max * 1.25)}%"></b></div><span class="wc-n"></span></div>
        <div class="review" aria-live="polite"></div>
        <div class="quiz-actions"><button class="btn primary" data-act="finish">J'ai fini : voir la correction</button></div>
      </section>
    </div>
    <div id="a2-after"></div>
    ${o.history.length ? `<section class="card"><details><summary>Mes rédactions précédentes (${o.history.length})</summary>
      ${o.history.slice().reverse().map(h => `<div class="old"><p class="muted small">${new Date((h.d) * 864e5).toLocaleDateString('fr-FR')} · ${h.n} mots · autoévaluation ${h.self}/12</p><p class="es-text">${esc(h.t).replace(/\n/g, '<br>')}</p></div>`).join('')}
    </details></section>` : ''}`;
  const ta = el.querySelector('#a2-text');
  bindAccents(el, () => ta);
  function update() {
    const t = ta.value, n = a2Words(t);
    try { localStorage.setItem(draftKey, t); } catch (e) { /* rien */ }
    const bar = el.querySelector('.wc-bar i');
    bar.style.width = Math.min(100, 100 * n / (E.max * 1.25)) + '%';
    bar.className = n < E.min ? 'low' : n > E.max ? 'high' : 'ok';
    el.querySelector('.wc-n').textContent = `${n} mot${n > 1 ? 's' : ''} ${n < E.min ? `(encore ${E.min - n})` : n > E.max ? '(trop long)' : '✓'}`;
    E.points.forEach((p, i) => el.querySelector(`[data-p="${i}"]`).classList.toggle('on', a2PointTest(t, p)));
    const rev = t.trim().length > 20 ? a2Review(t) : [];
    el.querySelector('.review').innerHTML = rev.length ? `<p class="tip"><strong>Relecture :</strong> ${rev.join(' · ')}</p>` : '';
  }
  ta.addEventListener('input', update);
  update();
  el.onclick = e => {
    const ins = e.target.closest('[data-ins]');
    if (ins) {
      const s = ta.selectionStart, en = ta.selectionEnd, txt = ins.dataset.ins.replace(/…$/, ' ');
      ta.value = ta.value.slice(0, s) + txt + ta.value.slice(en);
      ta.focus(); ta.setSelectionRange(s + txt.length, s + txt.length);
      update();
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'finish') {
      const t = ta.value.trim(), n = a2Words(t);
      if (n < 20) { el.querySelector('.review').innerHTML = '<p class="tip">Écris au moins quelques phrases avant de voir la correction.</p>'; return; }
      const auto = E.points.filter(p => a2PointTest(t, p)).length;
      const after = el.querySelector('#a2-after');
      after.innerHTML = `
        <section class="card">
          <h2>Compare avec un modèle</h2>
          <div class="compare"><div><h3>Ton texte · ${n} mots</h3><p class="es-text">${esc(t).replace(/\n/g, '<br>')}</p></div>
          <div><h3>Un exemple de réponse${sayBtn(E.modele)}</h3><p class="es-text">${esc(E.modele).replace(/\n/g, '<br>')}</p></div></div>
          <p class="muted small">Bandito a repéré ${auto} élément${auto > 1 ? 's' : ''} sur ${E.points.length} de la checklist. Le modèle n'est pas la seule bonne réponse : compare surtout les structures.</p>
        </section>
        <section class="card selfeval">
          <h2>Évalue-toi comme un correcteur du DELE</h2>
          <p class="muted">Pour chaque critère : 0 = pas du tout, 3 = très bien. Sois honnête, c'est pour toi !</p>
          ${A2_CRITERIA.map(([k, name, desc]) => `<div class="crit"><div><strong>${name}</strong><p class="muted small">${desc}</p></div>
            <div class="seg" data-crit="${k}">${[0, 1, 2, 3].map(v => `<button type="button" data-v="${v}">${v}</button>`).join('')}</div></div>`).join('')}
          <div class="quiz-actions"><button class="btn primary" data-act="save" disabled>Enregistrer ma rédaction</button></div>
        </section>`;
      after.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const marks = {};
      after.onclick = ev => {
        const sb = ev.target.closest('[data-crit] button');
        if (sb) {
          const seg = sb.parentNode;
          marks[seg.dataset.crit] = +sb.dataset.v;
          seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === sb));
          after.querySelector('[data-act="save"]').disabled = Object.keys(marks).length < A2_CRITERIA.length;
          return;
        }
        if (ev.target.closest('[data-act="save"]')) {
          const self = Object.values(marks).reduce((a, v) => a + v, 0);
          const rec = { d: today(), t, n, auto, of: E.points.length, self, marks };
          try { localStorage.removeItem(draftKey); } catch (e) { /* rien */ }
          a2Log(auto, E.points.length);
          if (o.onDone) o.onDone(rec);
          const pct = Math.round(100 * self / 12);
          after.querySelector('.selfeval').innerHTML = `<h2>Rédaction enregistrée</h2>${resultBox(self, 12, pct)}
            <p>${pct >= 67 ? 'Ton texte remplit les attentes du niveau A2.' : 'Retravaille les critères les plus faibles et réécris le texte demain : c\'est comme ça qu\'on progresse.'}</p>
            <div class="quiz-actions"><button class="btn" data-act="rewrite">Écrire une nouvelle version</button></div>`;
        }
        if (ev.target.closest('[data-act="rewrite"]')) mountWriting(el, E, Object.assign({}, o, { history: (o.history || []) }));
      };
    }
  };
  return {
    grade() { const t = ta.value; return { ok: E.points.filter(p => a2PointTest(t, p)).length, total: E.points.length, words: a2Words(t), text: t }; },
  };
}

// ---------- Examen blanc ----------
function viewA2Exam() {
  const pickU = () => shuffle(A2_UNITS);
  const us = pickU();
  const [r1, r2, g1, w1] = [us[0], us[1], us[2], us[3]];
  app.innerHTML = `
    <p class="crumbs"><a href="#/a2">← Objectif A2</a></p>
    <h1>Examen blanc A2<small>Prueba de comprensión y expresión escritas</small></h1>
    <section class="card hero exam-intro"><div class="row between"><div class="grow">
      <p><strong>4 tâches</strong> tirées au hasard dans les unités : deux lectures, un texte à trous, une rédaction. Pas d'aide extérieure, pas de dictionnaire. Comme au DELE, il faut <strong>60 %</strong> pour réussir.</p>
      <p class="muted small">Le chrono est indicatif : 75 minutes.</p></div>
      <div class="timer" aria-live="off">75:00</div></div></section>
    <h2 class="exam-h">Tarea 1 · Comprensión de lectura</h2><div id="ex-r1"></div>
    <h2 class="exam-h">Tarea 2 · Comprensión de lectura</h2><div id="ex-r2"></div>
    <h2 class="exam-h">Tarea 3 · Gramática y vocabulario en contexto</h2><div id="ex-g1"></div>
    <h2 class="exam-h">Tarea 4 · Expresión escrita</h2><div id="ex-w1"></div>
    <section class="card"><div class="row between"><p class="grow">Relis-toi, puis rends ta copie. Tu verras ta note et les corrections.</p>
      <button class="btn primary" data-act="submit">Rendre ma copie</button></div><div id="ex-res"></div></section>`;
  const scores = {};
  mountReading(app.querySelector('#ex-r1'), r1.lecture, { onDone: (p, ok, t) => { scores.r1 = [ok, t]; } });
  mountReading(app.querySelector('#ex-r2'), r2.lecture, { onDone: (p, ok, t) => { scores.r2 = [ok, t]; } });
  const gaps = mountGaps(app.querySelector('#ex-g1'), g1.trous, { onDone: (p, ok, t) => { scores.g1 = [ok, t]; } });
  const wr = mountWriting(app.querySelector('#ex-w1'), w1.expression, { key: 'examen-' + w1.id, history: [] });
  // Pendant l'examen, chaque tâche se corrige seulement à la fin.
  app.querySelectorAll('#ex-r1 [data-act="check"], #ex-r2 [data-act="check"], #ex-g1 [data-act="check"], #ex-w1 [data-act="finish"]').forEach(b => { b.hidden = true; });
  app.querySelectorAll('.a2-read + p, .gaptext + p').forEach(p => p.remove());

  const end = Date.now() + 75 * 60000;
  const timerEl = app.querySelector('.timer');
  const tick = setInterval(() => {
    if (!timerEl.isConnected) return clearInterval(tick);
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    timerEl.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    timerEl.classList.toggle('late', s < 600);
  }, 1000);

  app.onclick = e => {
    if (!e.target.closest('[data-act="submit"]')) return;
    clearInterval(tick);
    ['#ex-r1', '#ex-r2'].forEach(sel => { const b = app.querySelector(sel + ' [data-act="check"]'); if (b) { b.dataset.force = '1'; b.click(); } });
    gaps.reveal();
    const w = wr.grade();
    // Rédaction : longueur + éléments de la consigne repérés (estimation automatique, sur 10).
    const lenOk = w.words >= w1.expression.min * 0.8 && w.words <= w1.expression.max * 1.3;
    const wScore = Math.round(10 * (0.7 * (w.ok / w.total) + (lenOk ? 0.3 : w.words > 15 ? 0.1 : 0)));
    const parts = [
      ['Lecture 1', ...(scores.r1 || [0, 1])], ['Lecture 2', ...(scores.r2 || [0, 1])], ['Texte à trous', ...(scores.g1 || [0, 1])], ['Rédaction (estimation)', wScore, 10],
    ];
    const pct = Math.round(100 * parts.reduce((s, p) => s + p[1] / p[2], 0) / parts.length);
    a2State().exams.push({ d: today(), score: pct });
    saveState();
    a2Emit('a2-exam', { pct });
    app.querySelector('#ex-res').innerHTML = `
      <div class="a2-score ${pct >= 60 ? 'pass' : 'fail'}"><p class="score">${pct} %</p>
      <p>${pct >= 60 ? '¡Apto! Tu as le niveau A2 à l\'écrit sur cet examen.' : 'No apto… pour cette fois. Refais les unités des tâches ratées et retente.'}</p></div>
      <table><tbody>${parts.map(([n, ok, t]) => `<tr><td>${n}</td><td class="num">${ok} / ${t}</td></tr>`).join('')}</tbody></table>
      <p class="muted small">La note de rédaction est estimée d'après la longueur et les éléments de la consigne. Pour une vraie correction, compare avec le modèle de l'unité « ${esc(w1.titre)} ».</p>
      <div class="quiz-actions"><a class="btn" href="#/a2/${w1.id}/expression">Voir la rédaction modèle</a><button class="btn primary" data-act="again">Nouvel examen</button></div>`;
    e.target.closest('[data-act="submit"]').remove();
    app.querySelector('#ex-res').scrollIntoView({ behavior: 'smooth', block: 'center' });
    app.onclick = ev => { if (ev.target.closest('[data-act="again"]')) viewA2Exam(); };
  };
}
