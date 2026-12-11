/* Révisions de cours (autres matières que l'espagnol) : fiche des points clés + QCM corrigés.
   Un cours = un fichier js/cours/<id>.js qui fait COURSES.push({...}), chargé dans index.html.
   Format : { id, titre, matiere, description, parties: [ { id, titre, court,
     sections: [ { titre, points: ["texte, **surligné**"] } ],
     qcm: [ { q, choix: [...], bonne: index, explication } ] } ] }
   Les réponses sont mélangées à l'affichage. */

const COURSES = [];
const COURSE_KEY = 'bandito-cours-v1';
const EXAM_N = 20;
let courseScores = {};
try { courseScores = JSON.parse(localStorage.getItem(COURSE_KEY) || '{}') || {}; } catch (e) { courseScores = {}; }
function saveCourseScores() { try { localStorage.setItem(COURSE_KEY, JSON.stringify(courseScores)); } catch (e) { /* mémoire seule */ } }
function courseById(id) { return COURSES.find(c => c.id === id); }
function courseBest(cid, pid) { const r = courseScores[cid + ':' + pid]; return r ? r.best : null; }
const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>');
const courseUi = { q: '' };

function courseTiles() {
  return COURSES.map(c => {
    const done = c.parties.map(p => courseBest(c.id, p.id)).filter(b => b != null);
    const avg = done.length ? Math.round(done.reduce((a, b) => a + b, 0) / done.length) + ' %' : '—';
    const nq = c.parties.reduce((t, p) => t + p.qcm.length, 0);
    return `<a class="tile" href="#/cours/${esc(c.id)}"><div class="name">${esc(c.titre)}</div>
      <div class="num">${avg}</div><div class="lbl">${done.length ? 'meilleur score moyen' : plural(nq, 'question', 'questions') + ' · pas encore commencé'}</div></a>`;
  }).join('');
}

function viewCourse(cid, pid, mode) {
  const c = courseById(cid);
  const parts = c.parties.map(p => p.id).concat('examen');
  if (!parts.includes(pid)) pid = c.parties[0].id;
  if (pid === 'examen') mode = 'qcm';
  const tabs = c.parties.map(p => [p.id, p.court || p.titre]).concat([['examen', 'Examen blanc']]);
  const base = `<h1>${esc(c.titre)}<small>${esc(c.description || '')}</small></h1>
    <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" data-part="${esc(id)}" class="${id === pid ? 'on' : ''}" aria-selected="${id === pid}">${esc(label)}</button>`).join('')}</div>`;
  const go = (p, m) => { const h = `#/cours/${c.id}/${p}${m === 'qcm' && p !== 'examen' ? '/qcm' : ''}`; if (location.hash === h) router(); else location.hash = h; };
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part, 'fiche');
    const m = e.target.closest('[data-mode]');
    if (m) return go(pid, m.dataset.mode);
  };
  if (mode === 'qcm') return runCourseQuiz(c, pid, base, go);

  const p = c.parties.find(x => x.id === pid);
  app.innerHTML = base + `
    <div class="row between" style="margin-bottom:1.1rem">
      <div class="seg"><button type="button" class="on">Fiche</button><button type="button" data-mode="qcm">QCM</button></div>
      <input type="search" id="course-q" placeholder="Rechercher dans la fiche" value="${esc(courseUi.q)}" aria-label="Rechercher dans la fiche" style="flex:0 1 300px">
    </div>
    <h2 class="part-title">${esc(p.titre)}</h2>
    <div class="sheet" id="sheet"></div>
    <p style="text-align:center"><button class="btn primary" data-mode="qcm">Passer au QCM (${plural(p.qcm.length, 'question', 'questions')})</button></p>`;
  const draw = () => {
    const q = stripAccents(courseUi.q.trim().toLowerCase());
    const has = s => stripAccents(s.toLowerCase()).includes(q);
    const html = p.sections.map(s => {
      const pts = !q || has(s.titre) ? s.points : s.points.filter(has);
      return pts.length ? `<section class="card"><h2>${esc(s.titre)}</h2><ul>${pts.map(x => `<li>${hl(x)}</li>`).join('')}</ul></section>` : '';
    }).join('');
    app.querySelector('#sheet').innerHTML = html || `<p class="muted">Aucun point ne contient « ${esc(courseUi.q)} ».</p>`;
  };
  app.querySelector('#course-q').addEventListener('input', e => { courseUi.q = e.target.value; draw(); });
  draw();
}

function runCourseQuiz(c, pid, base, go) {
  const pool = (pid === 'examen' ? c.parties : c.parties.filter(p => p.id === pid))
    .flatMap(p => p.qcm.map(q => Object.assign({ part: p.court || p.titre }, q)));
  const prep = list => list.map(q => Object.assign({}, q, { order: shuffle(q.choix.map((t, i) => ({ t, i }))) }));
  let list, i, picked, score, wrong, retry;
  const start = (qs, isRetry) => { list = prep(qs); i = 0; picked = null; score = 0; wrong = []; retry = isRetry; draw(); };
  const modeBar = pid === 'examen' ? '' : '<div class="seg" style="margin-bottom:1.1rem"><button type="button" data-mode="fiche">Fiche</button><button type="button" class="on">QCM</button></div>';

  function draw() {
    if (i >= list.length) return finish();
    const q = list[i], ans = picked != null, ok = ans && q.order[picked].i === q.bonne;
    app.innerHTML = base + modeBar + `
      <div class="quiz-top" style="max-width:720px;margin:0 auto 1.2rem"><div class="progress"><div style="width:${100 * (i + (ans ? 1 : 0)) / list.length}%"></div></div>
        <span class="count">${i + 1} / ${list.length}${retry ? ' · erreurs' : ''}</span></div>
      <section class="card quiz cquiz">
        <p class="q-label">${pid === 'examen' ? esc(q.part) + ' · ' : ''}Score : ${score} / ${i + (ans ? 1 : 0)}</p>
        <p class="cq">${esc(q.q)}</p>
        <div class="choices one">${q.order.map((o, k) => {
          const cls = ans ? (o.i === q.bonne ? 'good' : k === picked ? 'bad' : 'dim') : '';
          return `<button class="choice ${cls}" data-k="${k}" ${ans ? 'disabled' : ''}><kbd>${k + 1}</kbd>${esc(o.t)}</button>`;
        }).join('')}</div>
        ${ans ? `<div class="feedback"><div class="fb ${ok ? 'ok' : 'ko'}"><div class="title">${ok ? 'Bonne réponse' : 'Mauvaise réponse'}</div><div class="note">${esc(q.explication || '')}</div></div></div>
          <div class="quiz-actions"><button class="btn primary" data-next>${i + 1 < list.length ? 'Question suivante' : 'Voir mon score'}</button></div>` : ''}
        <p class="hint-keys">Touches 1 à ${q.order.length} pour répondre, Entrée pour continuer.</p>
      </section>`;
  }
  function pick(k) {
    if (picked != null) return;
    picked = k;
    const q = list[i];
    if (q.order[k].i === q.bonne) score++; else wrong.push({ q, k });
    draw();
  }
  function next() { if (picked == null) return; i++; picked = null; draw(); }
  function finish() {
    const pct = Math.round(100 * score / list.length);
    if (!retry) {
      const key = c.id + ':' + pid, r = courseScores[key] || {};
      courseScores[key] = { best: Math.max(r.best || 0, pct), last: pct, essais: (r.essais || 0) + 1 };
      saveCourseScores();
    }
    const msg = pct === 100 ? 'Parfait, rien à revoir.' : pct >= 75 ? 'Très bien. Relis les quelques erreurs ci-dessous.' : pct >= 50 ? 'En bonne voie : relis la fiche puis refais les erreurs.' : 'Relis la fiche de cette partie, puis réessaie.';
    app.innerHTML = base + modeBar + `
      <section class="card quiz">
        <p class="q-label">${retry ? 'Erreurs refaites' : 'QCM terminé'}</p>
        <p class="score">${pct} %</p>
        <p class="q-sub">${score} / ${list.length} · ${msg}${!retry ? ' Meilleur score : ' + courseBest(c.id, pid) + ' %.' : ''}</p>
        <div class="quiz-actions">
          ${wrong.length ? `<button class="btn primary" data-redo>Refaire mes ${plural(wrong.length, 'erreur', 'erreurs')}</button>` : ''}
          <button class="btn" data-again>${pid === 'examen' ? 'Nouvel examen blanc' : 'Recommencer'}</button>
          ${pid !== 'examen' ? '<button class="btn ghost" data-mode="fiche">Revoir la fiche</button>' : ''}
        </div>
      </section>
      ${wrong.length ? `<section class="card" style="max-width:720px;margin:0 auto"><h2>À revoir</h2>${wrong.map(w => `
        <div class="miss"><p><b>${esc(w.q.q)}</b></p><p class="ko-t">Ta réponse : ${esc(w.q.order[w.k].t)}</p>
        <p class="ok-t">Bonne réponse : ${esc(w.q.choix[w.q.bonne])}</p><p class="muted">${esc(w.q.explication || '')}</p></div>`).join('')}</section>` : ''}`;
  }
  const fresh = () => start(pid === 'examen' ? shuffle(pool).slice(0, EXAM_N) : shuffle(pool), false);
  app.onclick = e => {
    const t = e.target.closest('[data-part]');
    if (t) return go(t.dataset.part, 'fiche');
    const m = e.target.closest('[data-mode]');
    if (m) return go(pid, m.dataset.mode);
    const ch = e.target.closest('.choice');
    if (ch && !ch.disabled) return pick(+ch.dataset.k);
    if (e.target.closest('[data-next]')) return next();
    if (e.target.closest('[data-redo]')) return start(wrong.map(w => w.q), true);
    if (e.target.closest('[data-again]')) return fresh();
  };
  keyHandler = e => {
    if (e.target.matches && e.target.matches('input, textarea')) return;
    if (i >= list.length) return;
    if (picked == null && /^[1-8]$/.test(e.key) && +e.key <= list[i].order.length) { e.preventDefault(); pick(+e.key - 1); }
    else if (picked != null && e.key === 'Enter' && !(e.target.closest && e.target.closest('[data-next]'))) { e.preventDefault(); next(); }
  };
  fresh();
}
