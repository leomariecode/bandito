/* Succès (logros) et niveaux, fêtés par des médailles et une coupe en 3D (js/trophees3d.js, chargé à la demande).
   Les succès se calculent à partir de la sauvegarde S (core.js) : rien à appeler depuis les exercices,
   il suffit qu'ils enregistrent avec saveState(). Les évènements « bandito:event » (a2.js) déclenchent aussi une vérification.
   Sauvegarde propre : localStorage « bandito.succes.v1 » = { got: { id: date }, level, best, flags }. */

const SUCCES_KEY = 'bandito.succes.v1';
const TIER_XP = { bronze: 50, argent: 120, or: 300, platine: 600 };
const TIER_FR = { bronze: 'Bronze', argent: 'Argent', or: 'Or', platine: 'Platine' };
const LEVELS = ['Novato', 'Aprendiz', 'Turista', 'Viajero', 'Explorador', 'Aventurero', 'Conversador', 'Lector', 'Escritor', 'Maestro', 'Sabio', 'Leyenda'];

let SU = null;
function suLoad() {
  if (SU) return SU;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SUCCES_KEY)); } catch (e) { /* stockage bloqué */ }
  SU = Object.assign({ got: {}, level: null, flags: {}, best: 0 }, saved || {});
  return SU;
}
function suSave() { try { localStorage.setItem(SUCCES_KEY, JSON.stringify(SU)); } catch (e) { /* rien */ } }

// ---------- Mesures tirées de la sauvegarde ----------
function suCtx() {
  const days = S.days || {};
  let ok = 0, n = 0;
  Object.values(days).forEach(d => { ok += d.ok || 0; n += d.n || 0; });
  // série : jours consécutifs avec au moins une réponse, jusqu'à aujourd'hui (ou hier si rien encore aujourd'hui)
  const t = today();
  let streak = 0, d = days[t] && days[t].n ? t : t - 1;
  while (days[d] && days[d].n) { streak++; d--; }
  let mastered = 0;
  S.words.forEach(w => { if (wordStatus(w.id) === 'maîtrisé') mastered++; });
  const tenses = Object.keys(TENSES).map(k => S.conj[k] || { ok: 0, ko: 0 });
  const tenseGood = tenses.filter(c => c.ok + c.ko >= 30 && c.ok / (c.ok + c.ko) >= 0.8).length;
  const gramPerfect = Object.values(S.gram || {}).filter(g => g.best === 100).length;
  const a2 = (S.a2 && S.a2.u) || {};
  const au = Object.values(a2);
  const exams = (S.a2 && S.a2.exams) || [];
  return {
    ok, n, streak, mastered, tenseGood, gramPerfect,
    lectures: au.filter(u => (u.lecture || 0) >= 70).length,
    trous100: au.filter(u => u.trous === 100).length,
    ordre100: au.filter(u => u.ordre === 100).length,
    writings: au.reduce((s, u) => s + ((u.expr && u.expr.length) || 0), 0),
    units: typeof a2UnitsComplete === 'function' ? a2UnitsComplete() : 0,
    unitsTotal: typeof A2_UNITS !== 'undefined' ? A2_UNITS.length : 12,
    examBest: exams.length ? Math.max(...exams.map(e => e.score)) : 0,
    a2Vocab: S.words.filter(w => /^a2-/.test(w.id)).length,
    flags: suLoad().flags,
    best: suLoad().best,
  };
}

// [id, nom, description, icône, palier, (ctx) => [valeur, objectif]]
const SUCCES = [
  ['primeros-pasos', 'Primeros pasos', 'Donner ta première bonne réponse.', '👣', 'bronze', c => [c.ok, 1]],
  ['cien', 'Cien', '100 bonnes réponses.', '💯', 'bronze', c => [c.ok, 100]],
  ['quinientas', 'Quinientas', '500 bonnes réponses.', '🎯', 'argent', c => [c.ok, 500]],
  ['mil', 'Mil gracias', '1 000 bonnes réponses.', '🏵️', 'or', c => [c.ok, 1000]],
  ['racha-3', 'En racha', 'Réviser 3 jours d\'affilée.', '🔥', 'bronze', c => [c.streak, 3]],
  ['racha-7', 'Una semana entera', 'Réviser 7 jours d\'affilée.', '📅', 'argent', c => [c.streak, 7]],
  ['racha-30', 'Imparable', 'Réviser 30 jours d\'affilée.', '☄️', 'platine', c => [c.streak, 30]],
  ['seguidas-20', 'Sin fallos', '20 bonnes réponses de suite, sans erreur.', '⚡', 'argent', c => [c.best, 20]],
  ['vocab-25', 'Palabrero', '25 mots maîtrisés.', '📚', 'bronze', c => [c.mastered, 25]],
  ['vocab-100', 'Diccionario andante', '100 mots maîtrisés.', '📖', 'argent', c => [c.mastered, 100]],
  ['vocab-300', 'Políglota', '300 mots maîtrisés.', '🗣️', 'or', c => [c.mastered, 300]],
  ['coleccionista', 'Coleccionista', 'Ajouter le vocabulaire d\'une unité A2 à ta révision.', '🧺', 'bronze', c => [c.a2Vocab ? 1 : 0, 1]],
  ['conj-1', 'Buen conjugador', 'Un temps réussi à 80 % (sur au moins 30 réponses).', '⏳', 'bronze', c => [c.tenseGood, 1]],
  ['conj-7', 'Señor del tiempo', 'Les 7 temps réussis à 80 % (30 réponses chacun).', '⌛', 'or', c => [c.tenseGood, 7]],
  ['gram-100', 'Gramático', '100 % au quiz d\'une fiche de grammaire.', '✒️', 'argent', c => [c.gramPerfect, 1]],
  ['lector', 'Lector', 'Valider une lecture A2 (70 % ou plus).', '👓', 'bronze', c => [c.lectures, 1]],
  ['lector-voraz', 'Lector voraz', 'Valider les 12 lectures A2.', '🦉', 'or', c => [c.lectures, 12]],
  ['escritor', 'Escritor', 'Terminer ta première rédaction.', '✍️', 'bronze', c => [c.writings, 1]],
  ['pluma-de-oro', 'Pluma de oro', 'Terminer 10 rédactions.', '🪶', 'or', c => [c.writings, 10]],
  ['huecos', 'Ni un hueco', '100 % du premier coup à un texte à trous.', '🧩', 'argent', c => [c.trous100, 1]],
  ['orden', 'Orden y concierto', '100 % du premier coup aux phrases dans l\'ordre.', '🎼', 'argent', c => [c.ordre100, 1]],
  ['unidad', 'Primera unidad', 'Terminer une unité A2 en entier.', '🏅', 'argent', c => [c.units, 1]],
  ['mitad', 'A mitad de camino', 'Terminer 6 unités A2.', '🗺️', 'or', c => [c.units, 6]],
  ['camino', 'Camino completo', 'Terminer les 12 unités A2.', '👑', 'platine', c => [c.units, c.unitsTotal]],
  ['apto', '¡Apto!', 'Réussir l\'examen blanc A2 (60 % ou plus).', '🎓', 'or', c => [c.examBest, 60]],
  ['sobresaliente', 'Sobresaliente', '80 % ou plus à l\'examen blanc A2.', '🌟', 'platine', c => [c.examBest, 80]],
  ['madrugador', 'Madrugador', 'Réviser avant 7 h du matin.', '🌅', 'bronze', c => [c.flags.early ? 1 : 0, 1]],
  ['noctambulo', 'Noctámbulo', 'Réviser après 23 h.', '🌙', 'bronze', c => [c.flags.late ? 1 : 0, 1]],
];

function suXp(c) {
  const got = suLoad().got;
  let xp = c.ok * 10;
  SUCCES.forEach(s => { if (got[s[0]]) xp += TIER_XP[s[4]]; });
  return xp;
}
// Niveau n atteint à 150·n·(n+1)/2 XP : 150, 450, 900, 1500…
function suLevel(xp) {
  let n = 0;
  while (xp >= 150 * (n + 1) * (n + 2) / 2) n++;
  const from = 150 * n * (n + 1) / 2, to = 150 * (n + 1) * (n + 2) / 2;
  return { n: n + 1, name: LEVELS[Math.min(n, LEVELS.length - 1)], from, to, pct: Math.round(100 * (xp - from) / (to - from)) };
}

// ---------- Détection et file d'attente des fêtes ----------
const queue = [];
let showing = false, t3 = null;
function loadT3() {
  if (!t3) {
    t3 = import(new URL('js/trophees3d.js', document.baseURI).href).then(m => m).catch(() => null);
  }
  return t3;
}
function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
function suCheck(silent) {
  if (!S) return;
  const su = suLoad(), c = suCtx();
  const fresh = [];
  SUCCES.forEach(s => {
    if (su.got[s[0]]) return;
    const [v, goal] = s[5](c);
    if (v >= goal) { su.got[s[0]] = Date.now(); fresh.push(s); }
  });
  const lvl = suLevel(suXp(c));
  const first = su.level == null;
  const up = !first && lvl.n > su.level;
  su.level = lvl.n;
  suSave();
  if (silent || first) return; // première visite : on range les anciens succès sans tout fêter d'un coup
  fresh.forEach(s => queue.push({ kind: 'medal', id: s[0], tier: s[4], icon: s[3], name: s[1], desc: s[2], title: '¡Logro desbloqueado!', label: 'Médaille ' + TIER_FR[s[4]].toLowerCase() }));
  if (up) queue.push({ kind: 'cup', tier: lvl.n >= 10 ? 'platine' : lvl.n >= 6 ? 'or' : lvl.n >= 3 ? 'argent' : 'bronze', name: `Nivel ${lvl.n} · ${lvl.name}`, desc: 'Tu passes au niveau supérieur. ¡Sigue así!', title: '¡Subes de nivel!', label: `Niveau ${lvl.n}` });
  if (queue.length) pump();
}
function pump() {
  if (showing || !queue.length) return;
  // On laisse d'abord les lutins finir leur fête.
  if (document.querySelector('.noel-party, .trophy3d')) { setTimeout(pump, 700); return; }
  showing = true;
  const o = queue.shift();
  const done = () => { showing = false; setTimeout(pump, 250); };
  if (!webglOk()) { fallbackToast(o); setTimeout(done, 3200); return; }
  loadT3().then(m => {
    if (!m) { fallbackToast(o); setTimeout(done, 3200); return; }
    m.celebrate(o).then(done);
  });
}
function fallbackToast(o) {
  const el = document.createElement('div');
  el.className = 'su-toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="coin3d t-${o.tier}"><span class="f">${o.kind === 'cup' ? '🏆' : o.icon}</span><span class="b"></span></span>
    <span><strong>${esc(o.title)}</strong><br>${esc(o.name)}</span>`;
  document.body.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 3000);
}

// Bonnes réponses d'affilée et heure de révision, à partir de chaque réponse enregistrée.
let runOk = 0;
const _logDay = logDay;
logDay = function (ok) { // eslint-disable-line no-global-assign
  _logDay(ok);
  const su = suLoad();
  runOk = ok ? runOk + 1 : 0;
  if (runOk > (su.best || 0)) su.best = runOk;
  const h = new Date().getHours();
  if (h < 7 && h >= 4) su.flags.early = true;
  if (h >= 23 || h < 2) su.flags.late = true;
};
let checkTimer = 0;
const _saveState = saveState;
saveState = function () { // eslint-disable-line no-global-assign
  _saveState();
  clearTimeout(checkTimer);
  checkTimer = setTimeout(() => suCheck(false), 350);
};
document.addEventListener('bandito:event', () => { clearTimeout(checkTimer); checkTimer = setTimeout(() => suCheck(false), 350); });

// ---------- Affichage ----------
function succesStrip() {
  const c = suCtx(), lvl = suLevel(suXp(c)), got = suLoad().got;
  const n = SUCCES.filter(s => got[s[0]]).length;
  const recent = SUCCES.filter(s => got[s[0]]).sort((a, b) => got[b[0]] - got[a[0]]).slice(0, 5);
  return `<a class="card su-strip" href="#/succes">
    <span class="su-lvl"><span class="su-lvl-n">${lvl.n}</span></span>
    <span class="grow"><strong>Nivel ${lvl.n} · ${lvl.name}</strong>
      <span class="su-xp"><i style="width:${lvl.pct}%"></i></span>
      <span class="muted small">${n} / ${SUCCES.length} succès · ${c.streak ? `série de ${plural(c.streak, 'jour', 'jours')} 🔥` : 'pas de série en cours'}</span></span>
    <span class="su-mini">${recent.map(s => `<span class="coin3d t-${s[4]} sm" title="${esc(s[1])}"><span class="f">${s[3]}</span><span class="b"></span></span>`).join('')}</span>
  </a>`;
}

let disposeViewer = null;
function viewSucces() {
  const c = suCtx(), xp = suXp(c), lvl = suLevel(xp), got = suLoad().got;
  const n = SUCCES.filter(s => got[s[0]]).length;
  const order = { platine: 3, or: 2, argent: 1, bronze: 0 };
  const list = SUCCES.slice().sort((a, b) => (!!got[b[0]] - !!got[a[0]]) || (got[b[0]] || 0) - (got[a[0]] || 0) || order[a[4]] - order[b[4]]);
  app.innerHTML = `
    <h1>Succès<small>logros y niveles</small></h1>
    <section class="card su-head">
      <div class="su-stage" id="su-stage" aria-label="Ta coupe de niveau en 3D"></div>
      <div class="grow">
        <p class="muted small">Ton niveau</p>
        <h2 class="su-title">Nivel ${lvl.n} · ${lvl.name}</h2>
        <div class="su-xp big"><i style="width:${lvl.pct}%"></i></div>
        <p class="muted small">${xp.toLocaleString('fr-FR')} XP · encore ${(lvl.to - xp).toLocaleString('fr-FR')} XP pour le niveau ${lvl.n + 1}${LEVELS[lvl.n] ? ` (${LEVELS[lvl.n]})` : ''}</p>
        <div class="tiles su-tiles">
          <div class="tile"><div class="num">${n}<small>/${SUCCES.length}</small></div><div class="lbl">succès</div></div>
          <div class="tile"><div class="num">${c.streak}</div><div class="lbl">jours de série</div></div>
          <div class="tile"><div class="num">${c.best}</div><div class="lbl">record de bonnes réponses de suite</div></div>
        </div>
        <p class="muted small">10 XP par bonne réponse, plus un bonus par médaille : bronze ${TIER_XP.bronze}, argent ${TIER_XP.argent}, or ${TIER_XP.or}, platine ${TIER_XP.platine}.</p>
      </div>
    </section>
    <div class="su-grid">${list.map(s => {
      const [v, goal] = s[5](c), has = !!got[s[0]];
      return `<button class="su-card${has ? ' got' : ''}" data-su="${s[0]}">
        <span class="su-medal"><img alt="" data-medal="${s[4]}|${s[3]}|${has ? 0 : 1}"><span class="coin3d t-${has ? s[4] : 'lock'}"><span class="f">${has ? s[3] : '🔒'}</span><span class="b"></span></span></span>
        <span class="su-name">${esc(s[1])}</span>
        <span class="su-desc">${esc(s[2])}</span>
        ${has ? `<span class="badge t-${s[4]}">${TIER_FR[s[4]]} · ${new Date(got[s[0]]).toLocaleDateString('fr-FR')}</span>`
          : `<span class="su-prog"><i style="width:${Math.min(100, 100 * v / goal)}%"></i></span><span class="muted small">${Math.min(v, goal)} / ${goal}</span>`}
      </button>`;
    }).join('')}</div>
    <dialog id="su-dlg" class="su-dlg"><div class="su-view"></div><div class="su-dlg-text"></div>
      <div class="quiz-actions"><button class="btn" data-act="replay">Revoir la fête</button><button class="btn primary" data-act="close">Fermer</button></div></dialog>`;

  // Médailles en vrai 3D : images rendues une fois par WebGL, puis coupe animée du niveau.
  if (webglOk()) {
    loadT3().then(m => {
      if (!m || !app.querySelector('.su-grid')) return;
      app.querySelectorAll('img[data-medal]').forEach(img => {
        const [tier, icon, locked] = img.dataset.medal.split('|');
        try { img.src = m.snapshot({ tier, icon, locked: locked === '1' }, 220); img.parentNode.classList.add('webgl'); } catch (e) { /* garde la version CSS */ }
      });
      const stage = app.querySelector('#su-stage');
      if (stage) {
        if (disposeViewer) disposeViewer();
        disposeViewer = m.viewer(stage, { kind: 'cup', tier: lvl.n >= 10 ? 'platine' : lvl.n >= 6 ? 'or' : lvl.n >= 3 ? 'argent' : 'bronze' });
        const stop = () => { if (disposeViewer && !stage.isConnected) { disposeViewer(); disposeViewer = null; window.removeEventListener('hashchange', stop); } };
        window.addEventListener('hashchange', stop);
      }
    });
  }
  const dlg = app.querySelector('#su-dlg');
  let stopDlg = null, current = null;
  dlg.addEventListener('close', () => { if (stopDlg) { stopDlg(); stopDlg = null; } });
  app.onclick = e => {
    const card = e.target.closest('[data-su]');
    if (card) {
      const s = SUCCES.find(x => x[0] === card.dataset.su), has = !!got[s[0]];
      current = s;
      dlg.querySelector('.su-dlg-text').innerHTML = `<h2>${esc(s[1])}</h2><p>${esc(s[2])}</p><p class="muted small">${has ? `Médaille ${TIER_FR[s[4]].toLowerCase()} obtenue le ${new Date(got[s[0]]).toLocaleDateString('fr-FR')}.` : 'Pas encore débloqué.'} Fais-la tourner du doigt.</p>`;
      dlg.querySelector('[data-act="replay"]').hidden = !has;
      dlg.showModal();
      const view = dlg.querySelector('.su-view');
      view.innerHTML = '';
      if (webglOk()) loadT3().then(m => { if (m && dlg.open) stopDlg = m.viewer(view, { tier: s[4], icon: s[3], locked: !has }); });
      else view.innerHTML = `<span class="coin3d big t-${has ? s[4] : 'lock'}"><span class="f">${has ? s[3] : '🔒'}</span><span class="b"></span></span>`;
      return;
    }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'close') dlg.close();
    if (act.dataset.act === 'replay' && current) {
      dlg.close();
      queue.push({ kind: 'medal', tier: current[4], icon: current[3], name: current[1], desc: current[2], title: '¡Logro desbloqueado!', label: 'Médaille ' + TIER_FR[current[4]].toLowerCase() });
      pump();
    }
  };
}

// Premier calcul silencieux (range les succès déjà mérités avant cette version), puis vérifications normales.
if (typeof S !== 'undefined' && S) suCheck(true);
window.BanditoSucces = { check: suCheck, list: SUCCES, test(kind) { queue.push(kind === 'cup' ? { kind: 'cup', tier: 'or', name: 'Nivel 5 · Explorador', desc: 'Essai de la fête de niveau.', title: '¡Subes de nivel!', label: 'Niveau 5' } : { kind: 'medal', tier: 'or', icon: '🎓', name: '¡Apto!', desc: 'Essai de la fête des succès.', title: '¡Logro desbloqueado!', label: 'Médaille d\'or' }); pump(); } };
