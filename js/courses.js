/* Révisions de cours (autres matières que l'espagnol) : fiches, cartes mémo, QCM, révision espacée, examen blanc.

   Un cours = une matière de Bandito : un fichier js/cours/<id>.js qui fait COURSES.push({...}), chargé dans
   index.html. Il apparaît tout seul sur l'accueil (choix de la matière) avec son propre module et son menu.
   Format :
   { id, titre, matiere, description, source, icone (1 caractère), couleur (#hex),
     parties: [ { id, titre, court, intro,
       sections: [ { titre, diapos, points: ["texte, **surligné**"],
                     cartes: [ ["recto", "verso"] ],
                     qcm: [ ["question", ["bonne réponse", "leurre", "leurre", "leurre"], "explication"] ] } ],
       qcm: [ ... ] } ] }          // qcm au niveau de la partie : facultatif (questions sans section)
   Dans un QCM, la bonne réponse est la première ; les propositions sont mélangées à l'affichage.
   L'ancien format objet { q, choix, bonne, explication } est aussi accepté.
   Chaque question et chaque carte a un identifiant tiré de son texte : la modifier remet sa révision à zéro.

   Routes : #/cours/<id>/<partie>[/<fiche|cartes|qcm>[/<n° de section>]], #/cours/<id>/revision, #/cours/<id>/examen */

const COURSES = [];
const COURSE_KEY = 'bandito-cours-v1';      // meilleurs scores par partie
const SRS_KEY = 'bandito-cours-srs-v1';     // révision espacée : { coursId: { itemId: { b, d, ok, ko } } }
const SRS_DAYS = [0, 1, 3, 7, 15, 30, 60];  // intervalle (jours) selon la boîte
const SRS_MASTER = 3;                       // boîte à partir de laquelle une question est « maîtrisée »
const REVIEW_MAX = 30;
const NEW_BATCH = 10;

function loadJSON(key) { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; } }
function saveJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* mémoire seule */ } }
let courseScores = loadJSON(COURSE_KEY);
let courseSrs = loadJSON(SRS_KEY);
function saveCourseScores() { saveJSON(COURSE_KEY, courseScores); }

const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>');
const courseUi = { q: '', examN: 20 };
function hashId(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }

// ---------- Préparation des données ----------
function prepCourse(c) {
  if (c._ready) return c;
  c.parties.forEach(p => {
    p.sections = p.sections || [];
    const mkQ = (raw, sec, si) => {
      const o = Array.isArray(raw) ? { q: raw[0], choix: raw[1], bonne: 0, explication: raw[2] } : Object.assign({ bonne: 0 }, raw);
      return Object.assign(o, { t: 'q', id: 'q' + hashId(o.q), part: p, sec, si });
    };
    p.sections.forEach((s, si) => {
      s.qcm = (s.qcm || []).map(raw => mkQ(raw, s, si));
      s.cartes = (s.cartes || []).map(([r, v]) => ({ t: 'c', id: 'c' + hashId(r), r, v, part: p, sec: s, si }));
    });
    p.items = p.sections.flatMap(s => s.qcm).concat((p.qcm || []).map(raw => mkQ(raw, null, -1)));
    p.cards = p.sections.flatMap(s => s.cartes);
  });
  c.items = c.parties.flatMap(p => p.items);
  c.cards = c.parties.flatMap(p => p.cards);
  c._ready = true;
  return c;
}
function courseById(id) { const c = COURSES.find(x => x.id === id); return c && prepCourse(c); }
function courseBest(cid, pid) { const r = courseScores[cid + ':' + pid]; return r ? r.best : null; }

// ---------- Révision espacée ----------
function srsOf(cid, id) { return (courseSrs[cid] || {})[id]; }
function srsRecord(cid, id, ok) {
  const all = courseSrs[cid] = courseSrs[cid] || {};
  const r = all[id] || { b: 0, d: 0, ok: 0, ko: 0 };
  if (ok) { r.b = Math.min(r.b + 1, SRS_DAYS.length - 1); r.ok++; } else { r.b = 1; r.ko++; }
  r.d = today() + (ok ? SRS_DAYS[r.b] : 0);
  all[id] = r;
  saveJSON(SRS_KEY, courseSrs);
}
const isDue = (cid, it) => { const r = srsOf(cid, it.id); return !!r && r.d <= today(); };
const isMastered = (cid, it) => { const r = srsOf(cid, it.id); return !!r && r.b >= SRS_MASTER; };
const isSeen = (cid, it) => !!srsOf(cid, it.id);
function srsStats(cid, items) {
  let mastered = 0, seen = 0, due = 0;
  items.forEach(it => { if (isSeen(cid, it)) seen++; if (isMastered(cid, it)) mastered++; if (isDue(cid, it)) due++; });
  return { total: items.length, mastered, seen, due, fresh: items.length - seen };
}
function dueList(c) {
  return c.items.concat(c.cards).filter(it => isDue(c.id, it))
    .sort((a, b) => srsOf(c.id, a.id).d - srsOf(c.id, b.id).d || srsOf(c.id, a.id).b - srsOf(c.id, b.id).b);
}
// Les éléments les moins connus d'abord, ordre aléatoire à niveau égal.
function byWeakness(cid, list) {
  return shuffle(list).sort((a, b) => ((srsOf(cid, a.id) || {}).b || 0) - ((srsOf(cid, b.id) || {}).b || 0));
}
function stackBar(s, label) {
  const pct = n => (s.total ? 100 * n / s.total : 0) + '%';
  return `<div class="stack" role="img" aria-label="${esc(label || '')} ${s.mastered} maîtrisées, ${s.seen - s.mastered} en cours, ${s.fresh} jamais vues">
    <i class="s-ok" style="width:${pct(s.mastered)}"></i><i class="s-mid" style="width:${pct(s.seen - s.mastered)}"></i></div>`;
}

// ---------- Accueil ----------
function courseTiles() {
  return COURSES.map(raw => {
    const c = prepCourse(raw), s = srsStats(c.id, c.items), due = dueList(c).length;
    const big = due ? due : Math.round(100 * s.mastered / (s.total || 1)) + ' %';
    const lbl = due ? `${due > 1 ? 'éléments' : 'élément'} à réviser aujourd'hui`
      : s.seen ? `des ${s.total} questions maîtrisées` : `${plural(s.total, 'question', 'questions')} · pas encore commencé`;
    return `<a class="tile" href="#/cours/${esc(c.id)}${due ? '/revision' : ''}"><div class="name">${esc(c.titre)}</div>
      <div class="num">${big}</div><div class="lbl">${lbl}</div>${stackBar(s, c.titre)}</a>`;
  }).join('');
}

// Carte de la matière sur l'accueil de Bandito.
function courseSubjects() {
  return COURSES.map(raw => {
    const c = prepCourse(raw), s = srsStats(c.id, c.items), due = dueList(c).length;
    const stat = due ? `<b>${due} ${due > 1 ? 'éléments' : 'élément'}</b> à réviser aujourd'hui` : s.seen ? 'Révision du jour terminée' : 'Pas encore commencé';
    return `<a class="subject" href="#/cours/${esc(c.id)}" style="--s:${esc(c.couleur || '#1f7a55')}">
      <span class="subject-logo">${esc(c.icone || c.titre[0])}</span>
      <span class="subject-body"><span class="subject-name">${esc(c.titre)}</span>
        <span class="subject-desc">${esc(c.description || '')}</span>
        <span class="subject-stat">${stat} · ${s.mastered} / ${s.total} questions maîtrisées</span></span>
      <span class="subject-go">→</span></a>`;
  }).join('');
}

// ---------- Page d'un cours ----------
function viewCourse(cid, pid, mode) {
  const c = courseById(cid);
  const sec = location.hash.split('/')[5];
  const ids = c.parties.map(p => p.id).concat('revision', 'examen');
  if (!ids.includes(pid)) pid = c.parties[0].id;
  if (!['fiche', 'cartes', 'qcm'].includes(mode)) mode = 'fiche';
  const due = dueList(c).length;
  const tabs = c.parties.map(p => [p.id, esc(p.court || p.titre)])
    .concat([['revision', `Révision${due ? ` <span class="pill">${due}</span>` : ''}`], ['examen', 'Examen blanc']]);
  const st = srsStats(c.id, c.items);
  const base = `<h1>${esc(c.titre)}<small>${esc(c.description || '')}</small></h1>
    <div class="course-meter"><div>${stackBar(st, c.titre)}</div>
      <span class="count">${st.mastered} / ${st.total} maîtrisées · ${st.seen} vues${due ? ` · <b>${due} à réviser</b>` : ''}</span></div>
    <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" data-part="${esc(id)}" class="${id === pid ? 'on' : ''}" aria-selected="${id === pid}">${label}</button>`).join('')}</div>`;
  const go = (p, m, s) => {
    const h = `#/cours/${c.id}/${p}${m && m !== 'fiche' ? '/' + m : ''}${s != null && s !== '' ? '/' + s : ''}`;
    if (location.hash === h) router(); else location.hash = h;
  };
  const ctx = { c, base, go };
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part);
  };
  if (pid === 'revision') return viewRevision(ctx);
  if (pid === 'examen') return viewExamSetup(ctx);
  const p = c.parties.find(x => x.id === pid);
  ctx.p = p;
  ctx.modeBar = `<div class="seg" style="margin-bottom:1.1rem">${[['fiche', 'Fiche'], ['cartes', 'Cartes mémo'], ['qcm', 'QCM']]
    .map(([m, l]) => `<button type="button" data-mode="${m}" class="${m === mode ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const s = sec != null && p.sections[+sec] ? p.sections[+sec] : null;
  if (mode === 'qcm') {
    const list = s ? s.qcm : p.items;
    return runSession(ctx, shuffle(list), { title: s ? s.titre : p.titre, scoreKey: s ? null : c.id + ':' + p.id, again: () => go(p.id, 'qcm', sec) });
  }
  if (mode === 'cartes') {
    const list = s ? s.cartes : p.cards;
    return runSession(ctx, byWeakness(c.id, list), { title: s ? s.titre : p.titre, again: () => go(p.id, 'cartes', sec) });
  }
  viewSheet(ctx);
}

function viewSheet({ c, p, base, modeBar, go }) {
  const sts = srsStats(c.id, p.items);
  app.innerHTML = base + `
    <div class="row between" style="margin-bottom:1.1rem">${modeBar.replace('margin-bottom:1.1rem', 'margin:0')}
      <input type="search" id="course-q" placeholder="Rechercher dans la fiche" value="${esc(courseUi.q)}" aria-label="Rechercher dans la fiche" style="flex:0 1 300px">
    </div>
    <h2 class="part-title">${esc(p.titre)}</h2>
    ${p.intro ? `<p class="part-intro">${esc(p.intro)}</p>` : ''}
    <p class="muted part-stats">${sts.mastered} / ${sts.total} questions maîtrisées · ${plural(p.cards.length, 'carte mémo', 'cartes mémo')}</p>
    <nav class="toc" aria-label="Sections">${p.sections.map((s, i) => `<a href="#sec-${i}" data-jump="${i}">${i + 1}. ${esc(s.titre)}</a>`).join('')}</nav>
    <div class="sheet" id="sheet"></div>
    <p style="text-align:center"><button class="btn" data-mode="cartes">Cartes mémo (${p.cards.length})</button>
      <button class="btn primary" data-mode="qcm">QCM de la partie (${plural(p.items.length, 'question', 'questions')})</button></p>`;
  const draw = () => {
    const q = stripAccents(courseUi.q.trim().toLowerCase());
    const has = x => stripAccents(x.toLowerCase()).includes(q);
    const html = p.sections.map((s, i) => {
      const pts = !q || has(s.titre) ? s.points : s.points.filter(has);
      if (!pts.length) return '';
      const ss = srsStats(c.id, s.qcm);
      return `<section class="card sec" id="sec-${i}"><h2>${i + 1}. ${esc(s.titre)}</h2>
        ${s.diapos ? `<p class="diapos">Diapos ${esc(s.diapos)}</p>` : ''}
        <ul>${pts.map(x => `<li>${hl(x)}</li>`).join('')}</ul>
        ${s.qcm.length ? `<div class="sec-foot"><span class="badge ${ss.mastered === ss.total ? 'ok' : ss.seen ? 'mid' : ''}">${ss.mastered} / ${ss.total} maîtrisées</span>
          <button class="btn small" data-sec-qcm="${i}">S'entraîner sur cette section</button></div>` : ''}</section>`;
    }).join('');
    app.querySelector('#sheet').innerHTML = html || `<p class="muted">Aucun point ne contient « ${esc(courseUi.q)} ».</p>`;
  };
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part);
    const m = e.target.closest('[data-mode]');
    if (m) return go(p.id, m.dataset.mode);
    const sq = e.target.closest('[data-sec-qcm]');
    if (sq) return go(p.id, 'qcm', sq.dataset.secQcm);
    const j = e.target.closest('[data-jump]');
    if (j) {
      e.preventDefault();
      if (courseUi.q) { courseUi.q = ''; app.querySelector('#course-q').value = ''; draw(); }
      const el = document.getElementById('sec-' + j.dataset.jump);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  app.querySelector('#course-q').addEventListener('input', e => { courseUi.q = e.target.value; draw(); });
  draw();
}

// ---------- Révision espacée ----------
function viewRevision(ctx) {
  const { c, base, go } = ctx;
  const due = dueList(c);
  const fresh = byWeakness(c.id, c.items.filter(it => !isSeen(c.id, it))).slice(0, NEW_BATCH);
  const st = srsStats(c.id, c.items);
  const per = c.parties.map(p => {
    const s = srsStats(c.id, p.items), dc = p.items.concat(p.cards).filter(it => isDue(c.id, it)).length;
    return `<tr><td>${esc(p.court || p.titre)}<div class="muted small">${esc(p.titre)}</div></td><td style="min-width:120px">${stackBar(s, p.titre)}</td>
      <td class="num-cell">${s.mastered} / ${s.total}</td><td class="num-cell">${dc || '—'}</td></tr>`;
  }).join('');
  app.innerHTML = base + `
    <section class="card hero revision-hero">
      ${due.length ? `<h2>${plural(due.length, 'élément', 'éléments')} à réviser aujourd'hui</h2>
        <p class="muted">Questions et cartes que tu as déjà vues, revenues au bon moment : une bonne réponse les espace (1, 3, 7, 15, 30 puis 60 jours), une erreur les fait revenir dès aujourd'hui.</p>
        <button class="btn primary" data-start="due">Commencer la révision${due.length > REVIEW_MAX ? ` (${REVIEW_MAX} premiers)` : ''}</button>`
      : `<h2>${st.seen ? 'Rien à réviser aujourd\'hui' : 'Commence ta révision espacée'}</h2>
        <p class="muted">${st.seen ? 'Tout est à jour. Tu peux découvrir de nouvelles questions ou repasser un QCM.' : 'Chaque question à laquelle tu réponds entre dans la révision espacée et reviendra au bon moment.'}</p>`}
      ${fresh.length ? `<button class="btn${due.length ? '' : ' primary'}" data-start="new">Découvrir ${plural(fresh.length, 'nouvelle question', 'nouvelles questions')}</button>` : ''}
    </section>
    <section class="card"><h2>Progression par partie</h2>
      <table class="prog parts"><thead><tr><th>Partie</th><th>Maîtrise</th><th class="num-cell">Maîtrisées</th><th class="num-cell">À réviser</th></tr></thead><tbody>${per}</tbody></table>
      <p class="muted small">Une question est maîtrisée après 3 bonnes réponses espacées. Vert : maîtrisées · jaune : en cours.</p></section>`;
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part);
    const b = e.target.closest('[data-start]');
    if (!b) return;
    const list = b.dataset.start === 'due' ? due.slice(0, REVIEW_MAX) : fresh;
    runSession(Object.assign({ modeBar: '' }, ctx), b.dataset.start === 'due' ? list : shuffle(list),
      { title: b.dataset.start === 'due' ? 'Révision du jour' : 'Nouvelles questions', again: () => go('revision') });
  };
}

// ---------- Examen blanc ----------
function viewExamSetup(ctx) {
  const { c, base, go } = ctx;
  const sizes = [10, 20, 40].filter(n => n <= c.items.length);
  app.innerHTML = base + `
    <section class="card quiz exam-setup">
      <p class="q-label">Examen blanc</p>
      <h2 class="part-title" style="margin:.2rem 0 .6rem">Questions tirées dans tout le cours</h2>
      <p class="muted">Comme le jour J : pas de correction pendant l'épreuve, le chrono tourne. Tu vois ton score, le détail par partie et les corrigés à la fin.</p>
      <div class="seg" style="margin:1rem 0">${sizes.map(n => `<button type="button" data-n="${n}" class="${n === courseUi.examN ? 'on' : ''}">${n} questions</button>`).join('')}</div>
      <div><button class="btn primary" data-go>Commencer l'examen</button></div>
      ${courseBest(c.id, 'examen') != null ? `<p class="q-sub">Meilleur score : ${courseBest(c.id, 'examen')} %</p>` : ''}
    </section>`;
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part);
    const n = e.target.closest('[data-n]');
    if (n) { courseUi.examN = +n.dataset.n; return viewExamSetup(ctx); }
    if (e.target.closest('[data-go]')) {
      // Tirage équilibré : chaque partie fournit des questions au prorata de sa taille.
      const N = Math.min(courseUi.examN, c.items.length);
      const picks = c.parties.flatMap(p => shuffle(p.items).slice(0, Math.round(N * p.items.length / c.items.length)));
      const rest = shuffle(c.items.filter(it => !picks.includes(it)));
      const list = shuffle(picks.concat(rest).slice(0, N));
      runSession(Object.assign({ modeBar: '' }, ctx), list, { title: 'Examen blanc', exam: true, scoreKey: c.id + ':examen', again: () => viewExamSetup(ctx) });
    }
  };
}

// ---------- Session : QCM et cartes mémo (et mélange des deux en révision) ----------
function runSession(ctx, items, opts) {
  const { c, base, go } = ctx;
  const modeBar = ctx.modeBar || '';
  let list, i, picked, flipped, results, retry, t0, timer;
  if (!items.length) {
    app.innerHTML = base + modeBar + `<section class="card quiz"><p class="muted">Rien à travailler ici pour l'instant.</p></section>`;
    return;
  }
  const prep = l => l.map(it => it.t === 'q' ? Object.assign({}, it, { order: shuffle(it.choix.map((t, k) => ({ t, k }))) }) : Object.assign({}, it));
  const start = (l, isRetry) => {
    list = prep(l); i = 0; picked = null; flipped = false; results = []; retry = isRetry; t0 = Date.now();
    clearInterval(timer);
    if (opts.exam && !isRetry) timer = setInterval(() => {
      const el = document.getElementById('chrono');
      if (!el) return clearInterval(timer);
      el.textContent = mmss(Date.now() - t0);
    }, 1000);
    draw();
  };
  const mmss = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const where = it => `${esc(it.part.court || it.part.titre)}${it.sec ? ' · ' + esc(it.sec.titre) : ''}`;
  const exam = () => opts.exam && !retry;

  function draw() {
    if (i >= list.length) return finish();
    const it = list[i], done = results.length, n = list.length;
    const okSoFar = results.filter(r => r.ok).length;
    const top = `<div class="quiz-top" style="max-width:720px;margin:0 auto 1.2rem"><div class="progress"><div style="width:${100 * done / n}%"></div></div>
      <span class="count">${i + 1} / ${n}${retry ? ' · erreurs' : ''}${exam() ? ` · <span id="chrono">${mmss(Date.now() - t0)}</span>` : ''}</span></div>`;
    let body;
    if (it.t === 'q') {
      const ans = picked != null, ok = ans && it.order[picked].k === it.bonne;
      body = `<section class="card quiz cquiz">
        <p class="q-label">${where(it)}${exam() ? '' : ` · Score : ${okSoFar} / ${done}`}</p>
        <p class="cq">${esc(it.q)}</p>
        <div class="choices one">${it.order.map((o, k) => {
          const cls = ans ? (o.k === it.bonne ? 'good' : k === picked ? 'bad' : 'dim') : '';
          return `<button class="choice ${cls}" data-k="${k}" ${ans ? 'disabled' : ''}><kbd>${k + 1}</kbd>${esc(o.t)}</button>`;
        }).join('')}</div>
        ${ans ? `<div class="feedback"><div class="fb ${ok ? 'ok' : 'ko'}"><div class="title">${ok ? 'Bonne réponse' : 'Mauvaise réponse'}</div>
            <div class="note">${esc(it.explication || '')}</div>
            ${it.sec ? `<div class="note src">Fiche : ${esc(it.sec.titre)}${it.sec.diapos ? ' · diapos ' + esc(it.sec.diapos) : ''}</div>` : ''}</div></div>
          <div class="quiz-actions"><button class="btn primary" data-next>${i + 1 < n ? 'Question suivante' : 'Voir mon score'}</button></div>` : ''}
        <p class="hint-keys">Touches 1 à ${it.order.length} pour répondre${exam() ? '' : ', Entrée pour continuer'}.</p>
      </section>`;
    } else {
      body = `<section class="card quiz flash ${flipped ? 'flipped' : ''}">
        <p class="q-label">Carte mémo · ${where(it)}</p>
        <button class="flash-face" data-flip aria-label="Retourner la carte">
          <span class="flash-r">${esc(it.r)}</span>
          ${flipped ? `<span class="flash-v">${hl(it.v)}</span>` : '<span class="flash-hint">Essaie de répondre de tête, puis retourne la carte</span>'}
        </button>
        <div class="quiz-actions">${flipped
          ? '<button class="btn" data-card="0"><kbd>1</kbd> À revoir</button><button class="btn primary" data-card="1"><kbd>2</kbd> Je savais</button>'
          : '<button class="btn primary" data-flip>Retourner la carte</button>'}</div>
        <p class="hint-keys">${flipped ? 'Touche 1 : à revoir · touche 2 : je savais.' : 'Espace ou Entrée pour retourner.'}</p>
      </section>`;
    }
    app.innerHTML = base + modeBar + top + body;
  }
  function record(ok, k) {
    const it = list[i];
    results.push({ it, ok, k });
    srsRecord(c.id, it.id, ok);
  }
  function pick(k) {
    if (picked != null) return;
    const it = list[i];
    record(it.order[k].k === it.bonne, k);
    if (exam()) { i++; return draw(); }
    picked = k; draw();
  }
  function rate(ok) { if (!flipped) return; record(ok); i++; flipped = false; draw(); }
  function next() { if (picked == null) return; i++; picked = null; draw(); }
  function finish() {
    clearInterval(timer);
    const n = results.length, ok = results.filter(r => r.ok).length, pct = Math.round(100 * ok / n);
    const wrong = results.filter(r => !r.ok);
    if (!retry && opts.scoreKey) {
      const r = courseScores[opts.scoreKey] || {};
      courseScores[opts.scoreKey] = { best: Math.max(r.best || 0, pct), last: pct, essais: (r.essais || 0) + 1 };
      saveCourseScores();
    }
    const mastered = results.filter(r => isMastered(c.id, r.it)).length;
    const msg = pct === 100 ? 'Parfait, rien à revoir.' : pct >= 75 ? 'Très bien. Relis les quelques erreurs ci-dessous.' : pct >= 50 ? 'En bonne voie : relis la fiche puis refais les erreurs.' : 'Relis la fiche de ces sections, puis réessaie.';
    const byPart = opts.exam && !retry ? `<table class="prog" style="margin:1rem auto 0;max-width:420px"><tbody>${c.parties.map(p => {
      const rs = results.filter(r => r.it.part === p); if (!rs.length) return '';
      const o = rs.filter(r => r.ok).length;
      return `<tr><td>${esc(p.court || p.titre)}</td><td class="num-cell">${o} / ${rs.length}</td><td class="num-cell">${Math.round(100 * o / rs.length)} %</td></tr>`;
    }).join('')}</tbody></table>` : '';
    app.innerHTML = base + modeBar + `
      <section class="card quiz">
        <p class="q-label">${retry ? 'Erreurs refaites' : esc(opts.title || 'Session terminée')}</p>
        <p class="score">${pct} %</p>
        <p class="q-sub">${ok} / ${n}${opts.exam && !retry ? ' en ' + mmss(Date.now() - t0) : ''} · ${msg}${!retry && opts.scoreKey ? ' Meilleur score : ' + courseScores[opts.scoreKey].best + ' %.' : ''}</p>
        <p class="q-sub">${plural(mastered, 'élément maîtrisé', 'éléments maîtrisés')} sur ${n} · les erreurs reviendront dans l'onglet Révision.</p>
        ${byPart}
        <div class="quiz-actions">
          ${wrong.length ? `<button class="btn primary" data-redo>Refaire mes ${plural(wrong.length, 'erreur', 'erreurs')}</button>` : ''}
          <button class="btn" data-again>${opts.exam ? 'Nouvel examen blanc' : 'Recommencer'}</button>
          ${ctx.p ? '<button class="btn ghost" data-mode="fiche">Revoir la fiche</button>' : '<button class="btn ghost" data-part="revision">Révision</button>'}
        </div>
      </section>
      ${wrong.length ? `<section class="card" style="max-width:720px;margin:0 auto"><h2>À revoir</h2>${wrong.map(w => w.it.t === 'q' ? `
        <div class="miss"><p><b>${esc(w.it.q)}</b></p>${w.k != null ? `<p class="ko-t">Ta réponse : ${esc(w.it.order[w.k].t)}</p>` : ''}
        <p class="ok-t">Bonne réponse : ${esc(w.it.choix[w.it.bonne])}</p><p class="muted">${esc(w.it.explication || '')}</p>
        ${w.it.sec ? `<p class="muted small">Fiche : ${where(w.it)}${w.it.sec.diapos ? ' · diapos ' + esc(w.it.sec.diapos) : ''}</p>` : ''}</div>` : `
        <div class="miss"><p><b>${esc(w.it.r)}</b></p><p class="ok-t">${hl(w.it.v)}</p><p class="muted small">${where(w.it)}</p></div>`).join('')}</section>` : ''}`;
  }
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) { clearInterval(timer); return go(t.dataset.part); }
    const m = e.target.closest('[data-mode]');
    if (m && ctx.p) { clearInterval(timer); return go(ctx.p.id, m.dataset.mode); }
    const ch = e.target.closest('.choice');
    if (ch && !ch.disabled) return pick(+ch.dataset.k);
    if (e.target.closest('[data-flip]')) { if (!flipped) { flipped = true; draw(); } return; }
    const cd = e.target.closest('[data-card]');
    if (cd) return rate(cd.dataset.card === '1');
    if (e.target.closest('[data-next]')) return next();
    if (e.target.closest('[data-redo]')) return start(results.filter(r => !r.ok).map(r => r.it), true);
    if (e.target.closest('[data-again]')) return opts.again ? opts.again() : start(items, false);
  };
  keyHandler = e => {
    if (e.target.matches && e.target.matches('input, textarea')) return;
    if (!list || i >= list.length) return;
    const it = list[i];
    if (it.t === 'q') {
      if (picked == null && /^[1-8]$/.test(e.key) && +e.key <= it.order.length) { e.preventDefault(); pick(+e.key - 1); }
      else if (picked != null && e.key === 'Enter' && !(e.target.closest && e.target.closest('[data-next]'))) { e.preventDefault(); next(); }
    } else if (!flipped && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); flipped = true; draw(); }
    else if (flipped && (e.key === '1' || e.key === '2')) { e.preventDefault(); rate(e.key === '2'); }
  };
  start(items, false);
}
