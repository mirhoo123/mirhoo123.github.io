const DAY = 24 * 60 * 60 * 1000;
const STORAGE_KEY = 'enacTrainer.v1';
const app = document.getElementById('app');

const defaultState = {
  cards: {},
  days: {},
  settings: { dailyNew: 3 },
};
let store = loadStore();
let view = 'home';
let quiz = null;
let library = { search: '', year: 'all', filter: 'all' };

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      settings: { ...defaultState.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(defaultState);
  }
}
function saveStore() { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }
function esc(s = '') {
  return String(s).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
}
function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function dayStats(key = todayKey()) {
  if (!store.days[key]) store.days[key] = { reviews: 0, correct: 0, newCards: 0 };
  return store.days[key];
}
function cardState(id) {
  if (!store.cards[id]) {
    store.cards[id] = {
      seen: false, due: 0, interval: 0, ease: 2.5, reps: 0, lapses: 0,
      correct: 0, wrong: 0, lastResult: null, firstSeen: null, lastSeen: null,
    };
  }
  return store.cards[id];
}
function questionById(id) { return QUESTIONS.find(q => q.id === id); }
function fmtDate(ts) {
  if (!ts) return 'jamais';
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(new Date(ts));
}
function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const aa = [...a].sort().join('|');
  const bb = [...b].sort().join('|');
  return aa === bb;
}
function correctLabels(q) { return q.correct.length ? q.correct : ['NONE']; }

const THEME_ORDER = [
  'Suites et séries',
  'Algèbre linéaire',
  'Polynômes',
  'Intégration',
  'Nombres complexes',
  'Probabilités',
  'Fonctions et équations',
  'Géométrie vectorielle',
];
function questionTheme(q) {
  const t = `${q.statement || ''} ${q.context || ''} ${Object.values(q.options || {}).join(' ')}`.toLowerCase();
  const has = (...words) => words.some(w => t.includes(w));
  if (has('probabilit', 'aléatoire', 'espérance', 'variance', 'pièce de monnaie', 'dés ', 'boules', 'tirage')) return 'Probabilités';
  if (has('matrice', 'endomorphisme', 'espace vectoriel', 'dimension', ' dim', 'valeur propre', 'vecteur propre', 'noyau', 'déterminant', 'application linéaire', 'hyperplan', 'gl3', 'mn(')) return 'Algèbre linéaire';
  if (has('polynôme', 'division euclidienne', 'coefficient dominant', 'degré', '∈r[x]', 'r[x]', 'x5', 'p = x')) return 'Polynômes';
  if (has('nombre complexe', 'complexe', 'module', 'argument', 'racine carrée', 'conjugué', ' z ∈c', 'z ∈c', 'zn = 1', 'ei ', 'i2 = −1', 'racines complexes')) return 'Nombres complexes';
  if (has('intégrale', 'intégration', 'primitive', 'dt', 'dx', 'aire', 'arcsin')) return 'Intégration';
  if (has('suite', 'série', 'converge', 'diverge', 'limite', 'somme', 'reste', 'pour tout n', 'pour n ∈', 'sn', 'un', 'vn', 'pn(a)', 'qn(a)')) return 'Suites et séries';
  if (has('produit scalaire', 'norme', 'vecteur', 'plan', 'droite', 'cercle', 'triangle', 'distance', 'géométrie')) return 'Géométrie vectorielle';
  return 'Fonctions et équations';
}
function themeStats() {
  return THEME_ORDER.map(label => {
    const questions = QUESTIONS.filter(q => questionTheme(q) === label);
    const cards = questions.map(q => cardState(q.id));
    const correct = cards.reduce((n, c) => n + c.correct, 0);
    const wrong = cards.reduce((n, c) => n + c.wrong, 0);
    const seen = cards.filter(c => c.seen).length;
    const mastered = cards.filter(c => c.seen && c.interval >= 7 && c.lastResult === true).length;
    const attempts = correct + wrong;
    return {
      label,
      total: questions.length,
      seen,
      mastered,
      correct,
      wrong,
      success: attempts ? Math.round(100 * correct / attempts) : null,
    };
  }).filter(t => t.total);
}
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getStats() {
  const now = Date.now();
  const cards = QUESTIONS.map(q => cardState(q.id));
  const seen = cards.filter(c => c.seen).length;
  const due = QUESTIONS.filter(q => {
    const c = cardState(q.id);
    return c.seen && c.due <= now;
  }).length;
  const correct = cards.reduce((n, c) => n + c.correct, 0);
  const wrong = cards.reduce((n, c) => n + c.wrong, 0);
  const mastered = cards.filter(c => c.seen && c.interval >= 7 && c.lastResult === true).length;
  return { seen, due, correct, wrong, mastered, total: QUESTIONS.length, streak: getStreak() };
}
function getStreak() {
  let streak = 0;
  const d = new Date();
  if (!store.days[todayKey(d)]?.reviews) d.setDate(d.getDate() - 1);
  while (store.days[todayKey(d)]?.reviews > 0) {
    streak += 1;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
function newCardsRemaining() {
  const today = dayStats();
  return Math.max(0, Number(store.settings.dailyNew || 1) - today.newCards);
}
function buildQueue(mode = 'due', singleId = null) {
  if (singleId) return [singleId];
  const now = Date.now();
  if (mode === 'errors') {
    return QUESTIONS.filter(q => {
      const c = cardState(q.id);
      return c.seen && (c.lastResult === false || c.wrong > c.correct);
    }).map(q => q.id);
  }
  if (mode === 'all') return shuffle(QUESTIONS.map(q => q.id));
  const due = QUESTIONS.filter(q => {
    const c = cardState(q.id);
    return c.seen && c.due <= now;
  }).map(q => q.id);
  const fresh = QUESTIONS.filter(q => !cardState(q.id).seen).slice(0, newCardsRemaining()).map(q => q.id);
  return [...due, ...fresh];
}
function startQuiz(mode = 'due', singleId = null) {
  const queue = buildQueue(mode, singleId);
  if (!queue.length) {
    view = 'home';
    render();
    return;
  }
  quiz = { queue, index: 0, selected: new Set(), revealed: false, result: null, mode };
  presentCurrent();
  view = 'quiz';
  render();
}
function presentCurrent() {
  const q = questionById(quiz.queue[quiz.index]);
  const c = cardState(q.id);
  const now = Date.now();
  if (!c.seen) {
    c.seen = true;
    c.firstSeen = now;
    dayStats().newCards += 1;
  }
  c.lastSeen = now;
  saveStore();
}
function currentQuestion() { return quiz ? questionById(quiz.queue[quiz.index]) : null; }

function shell(content, active = view) {
  return `
    <div class="app-shell">
      <header class="topbar">
        <div class="brand"><div class="brand-mark">E</div><div>ENAC Trainer</div></div>
        <div class="top-actions"><button class="text-btn" data-action="home">Accueil</button></div>
      </header>
      ${content}
      <nav class="nav-bottom" aria-label="Navigation">
        <button class="${active === 'home' ? 'active' : ''}" data-action="home">Réviser</button>
        <button class="${active === 'library' ? 'active' : ''}" data-action="library">Questions</button>
        <button class="${active === 'settings' ? 'active' : ''}" data-action="settings">Réglages</button>
      </nav>
      <div class="footer">100 questions extraites des annales maths EPL/S 2024-2026.<br><a href="https://app.devin.ai/sessions/b15cd90a27fa4875a4050bca4407f382">Demander une modification</a></div>
    </div>`;
}

function renderHome() {
  const s = getStats();
  const today = dayStats();
  const queueLen = buildQueue('due').length;
  const pct = s.total ? Math.round((s.seen / s.total) * 100) : 0;
  const success = (s.correct + s.wrong) ? Math.round(100 * s.correct / (s.correct + s.wrong)) : 0;
  const themeRows = themeStats().map(t => `
    <div class="theme-row">
      <div class="theme-main"><strong>${t.label}</strong><span>${t.seen}/${t.total} vues · ${t.mastered} maîtrisée${t.mastered > 1 ? 's' : ''}</span></div>
      <div class="theme-score"><strong>${t.success === null ? '—' : `${t.success}%`}</strong><span>${t.correct + t.wrong ? 'réussite' : 'pas encore tenté'}</span></div>
      <div class="progress-line theme-progress"><div style="width:${t.total ? Math.round(100 * t.seen / t.total) : 0}%"></div></div>
    </div>`).join('');
  const content = `
    <section class="hero">
      <p class="eyebrow">Maths ENAC EPL/S</p>
      <h1>Ta révision quotidienne façon Anki</h1>
      <p>Choisis les bonnes propositions, lis le corrigé, puis note la difficulté. Les questions ratées reviennent plus vite.</p>
      <div class="stats-grid">
        <div class="stat"><strong>${queueLen}</strong><span>à faire maintenant</span></div>
        <div class="stat"><strong>${s.streak}</strong><span>jour${s.streak > 1 ? 's' : ''} de suite</span></div>
        <div class="stat"><strong>${success}%</strong><span>de réussite</span></div>
        <div class="stat"><strong>${s.mastered}</strong><span>maîtrisées</span></div>
      </div>
      <div class="progress-line"><div style="width:${pct}%"></div></div>
      <p class="hint">${s.seen}/${s.total} questions vues · ${today.reviews} réponses aujourd'hui · ${newCardsRemaining()} nouvelle(s) disponible(s)</p>
      <button class="primary-btn" data-action="start" ${queueLen ? '' : 'disabled'}>Commencer la session</button>
      <div style="height:10px"></div>
      <div class="row">
        <button class="secondary-btn" data-action="errors">Revoir mes erreurs</button>
        <button class="secondary-btn" data-action="all">Mode libre</button>
      </div>
    </section>
    <section class="card">
      <h2>Progression par thème</h2>
      <p class="hint">Repère vite les chapitres où tu es fort ou en difficulté.</p>
      <div class="theme-list">${themeRows}</div>
    </section>
    <section class="card">
      <h2>Prochaine question du jour</h2>
      ${nextQuestionPreview()}
    </section>`;
  return shell(content, 'home');
}
function nextQuestionPreview() {
  const q = QUESTIONS.find(x => !cardState(x.id).seen) || QUESTIONS.find(x => cardState(x.id).due > Date.now()) || QUESTIONS[0];
  return `<p class="hint">${q.year} · question ${q.number}</p><img class="preview-original" src="images/${q.id}.webp" alt="Aperçu de la prochaine question" loading="lazy">`;
}

function renderQuiz() {
  const q = currentQuestion();
  const selected = quiz.selected;
  const revealed = quiz.revealed;
  const labels = correctLabels(q);
  const progress = Math.round(100 * quiz.index / quiz.queue.length);
  const options = ['A', 'B', 'C', 'D'].map(letter => {
    let cls = 'option';
    if (selected.has(letter)) cls += ' selected';
    if (revealed) {
      const isCorrect = q.correct.includes(letter);
      const wasSelected = selected.has(letter);
      if (isCorrect) cls += ' revealed-correct';
      else if (wasSelected) cls += ' revealed-wrong';
    }
    return `<button class="${cls}" data-option="${letter}" ${revealed ? 'disabled' : ''}>
      <span class="letter">${letter}</span><span class="optext">Proposition ${letter}</span>
    </button>`;
  }).join('');
  let noneCls = 'option';
  if (selected.has('NONE')) noneCls += ' selected';
  if (revealed && labels.includes('NONE')) noneCls += ' revealed-correct';
  else if (revealed && selected.has('NONE')) noneCls += ' revealed-wrong';

  const noneBtn = `<button class="${noneCls}" data-option="NONE" ${revealed ? 'disabled' : ''}>
    <span class="letter">0</span><span class="optext">Aucune des propositions n'est vraie.</span>
  </button>`;

  let answerHtml = '';
  if (revealed) {
    const good = quiz.result;
    const correctText = q.correct.length ? q.correct.join(', ') : 'aucune proposition';
    answerHtml = `
      <div class="result-banner ${good ? 'good' : 'bad'}">${good ? 'Bonne réponse.' : 'Réponse incorrecte.'}</div>
      <div class="answer-line">Réponse${q.correct.length > 1 ? 's' : ''} : <strong>${correctText}</strong></div>
      <h3 class="explanation-title">Corrigé</h3>
      <img class="correction-image" src="corrections/${q.id}.webp" alt="Corrigé original ${q.year} question ${q.number}" loading="lazy">
      <details class="text-correction"><summary>Version texte du corrigé</summary><div class="math-block">${esc(q.explanation || 'Corrigé indisponible.')}</div></details>
      <div class="ratings">
        <button class="rate-btn again" data-rate="again"><strong>À revoir</strong><span>dans 10 min</span></button>
        <button class="rate-btn" data-rate="hard"><strong>Difficile</strong><span>intervalle court</span></button>
        <button class="rate-btn good" data-rate="good"><strong>Bon</strong><span>rythme normal</span></button>
        <button class="rate-btn" data-rate="easy"><strong>Facile</strong><span>intervalle long</span></button>
      </div>`;
  }

  const content = `
    <section class="card">
      <div class="quiz-meta"><span>${q.year} · Question ${q.number} · ${questionTheme(q)}</span><span class="pill">${quiz.index + 1}/${quiz.queue.length}</span></div>
      <div class="progress-line"><div style="width:${progress}%"></div></div>
      ${q.contextImage ? `<div class="context-block"><div class="context-title">Contexte nécessaire</div><img src="${q.contextImage}" alt="Contexte original ${q.year}" loading="lazy"></div>` : (q.context ? `<div class="context"><details open><summary>Contexte nécessaire</summary><div class="math-block">${esc(q.context)}</div></details></div>` : '')}
      <div class="question-original"><img src="images/${q.id}.webp" alt="Énoncé original ${q.year} question ${q.number}" loading="lazy"><a href="images/${q.id}.webp" target="_blank" rel="noopener">Agrandir l'énoncé</a></div>
      <p class="hint">QCM ENAC : il peut y avoir zéro, une ou plusieurs bonnes réponses. Sélectionne ensuite valide.</p>
      <div class="options compact">${options}${noneBtn}</div>
      ${revealed ? answerHtml : `<button class="primary-btn" data-action="validate" ${selected.size ? '' : 'disabled'}>Valider ma réponse</button>`}
      <div style="height:10px"></div>
      <button class="secondary-btn" data-action="quit">Quitter la session</button>
    </section>`;
  return shell(content, 'home');
}

function renderLibrary() {
  const years = [...new Set(QUESTIONS.map(q => q.year))];
  const filtered = QUESTIONS.filter(q => {
    const c = cardState(q.id);
    const hay = `${q.year} ${q.number} ${q.statement} ${q.context} ${Object.values(q.options).join(' ')}`.toLowerCase();
    if (library.search && !hay.includes(library.search.toLowerCase())) return false;
    if (library.year !== 'all' && q.year !== Number(library.year)) return false;
    if (library.filter === 'seen' && !c.seen) return false;
    if (library.filter === 'new' && c.seen) return false;
    if (library.filter === 'errors' && !(c.seen && (c.lastResult === false || c.wrong > c.correct))) return false;
    if (library.filter === 'mastered' && !(c.seen && c.interval >= 7 && c.lastResult === true)) return false;
    return true;
  });
  const items = filtered.map(q => {
    const c = cardState(q.id);
    const preview = q.statement || q.context || q.options.A;
    const state = !c.seen ? 'nouvelle' : c.lastResult === false ? 'erreur' : c.interval >= 7 ? 'maîtrisée' : 'en cours';
    return `<article class="list-item">
      <div class="list-item-top"><div class="list-item-title">${q.year} · Q${q.number} · ${questionTheme(q)}</div><span class="pill">${state}</span></div>
      <div class="list-item-preview">${esc(preview)}</div>
      <div class="mini-stats">
        <span class="mini-stat good">✓ ${c.correct}</span><span class="mini-stat bad">✗ ${c.wrong}</span>
        <span class="mini-stat">réponse : ${q.correct.length ? q.correct.join(', ') : 'aucune'}</span>
        <span class="mini-stat">prochaine : ${c.seen ? fmtDate(c.due) : 'maintenant'}</span>
      </div>
      <div style="height:8px"></div>
      <button class="secondary-btn" data-review="${q.id}">Réviser cette question</button>
    </article>`;
  }).join('');
  const content = `
    <section class="card">
      <h2>Bibliothèque</h2>
      <p class="hint">Retrouve une question, ses réponses enregistrées et ton historique.</p>
      <div class="list-tools">
        <input type="search" placeholder="Rechercher…" value="${esc(library.search)}" data-lib="search">
        <select data-lib="year"><option value="all">Toutes années</option>${years.map(y => `<option value="${y}" ${library.year === String(y) ? 'selected' : ''}>${y}</option>`).join('')}</select>
        <select data-lib="filter">
          <option value="all" ${library.filter === 'all' ? 'selected' : ''}>Toutes</option>
          <option value="new" ${library.filter === 'new' ? 'selected' : ''}>Nouvelles</option>
          <option value="seen" ${library.filter === 'seen' ? 'selected' : ''}>Vues</option>
          <option value="errors" ${library.filter === 'errors' ? 'selected' : ''}>Erreurs</option>
          <option value="mastered" ${library.filter === 'mastered' ? 'selected' : ''}>Maîtrisées</option>
        </select>
      </div>
      <div class="question-list">${items || '<div class="empty">Aucune question ne correspond.</div>'}</div>
    </section>`;
  return shell(content, 'library');
}

function renderSettings() {
  const s = getStats();
  const content = `
    <section class="card settings-panel">
      <h2>Réglages</h2>
      <div class="setting-row"><label for="dailyNew">Nouvelles questions par jour</label><input id="dailyNew" type="number" min="1" max="20" value="${Number(store.settings.dailyNew || 3)}" data-setting="dailyNew"></div>
      <div class="setting-row"><span>Questions vues</span><strong>${s.seen}/${s.total}</strong></div>
      <div class="setting-row"><span>Réponses enregistrées</span><strong>${s.correct + s.wrong}</strong></div>
      <p class="hint">La progression est conservée sur ce téléphone dans le stockage local du navigateur. Elle ne se synchronise pas encore entre plusieurs appareils.</p>
      <button class="secondary-btn" data-action="export">Exporter ma progression</button>
      <button class="danger-btn" data-action="reset">Réinitialiser la progression</button>
    </section>`;
  return shell(content, 'settings');
}

function renderDone() {
  const content = `
    <section class="hero">
      <p class="eyebrow">Session terminée</p>
      <h1>Bravo, c'est fait pour aujourd'hui.</h1>
      <p>Tes réponses sont enregistrées. Les questions difficiles reviendront automatiquement au bon moment.</p>
      <button class="primary-btn" data-action="home">Retour à l'accueil</button>
      <div style="height:10px"></div>
      <button class="secondary-btn" data-action="all">Continuer en mode libre</button>
    </section>`;
  return shell(content, 'home');
}

function render() {
  if (view === 'quiz') app.innerHTML = renderQuiz();
  else if (view === 'library') app.innerHTML = renderLibrary();
  else if (view === 'settings') app.innerHTML = renderSettings();
  else if (view === 'done') app.innerHTML = renderDone();
  else app.innerHTML = renderHome();
}

function validateAnswer() {
  const q = currentQuestion();
  const selected = [...quiz.selected].sort();
  const expected = correctLabels(q).sort();
  const good = sameSet(selected, expected);
  quiz.result = good;
  quiz.revealed = true;
  const c = cardState(q.id);
  if (good) c.correct += 1; else c.wrong += 1;
  c.lastResult = good;
  const today = dayStats();
  today.reviews += 1;
  if (good) today.correct += 1;
  saveStore();
  render();
}
function rate(rating) {
  const q = currentQuestion();
  const c = cardState(q.id);
  const now = Date.now();
  c.reps += 1;
  if (rating === 'again') {
    c.lapses += 1;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.interval = 0;
    c.due = now + 10 * 60 * 1000;
  } else if (rating === 'hard') {
    c.ease = Math.max(1.3, c.ease - 0.15);
    c.interval = Math.max(1, Math.round((c.interval || 0.6) * 1.2));
    c.due = now + c.interval * DAY;
  } else if (rating === 'easy') {
    c.ease = Math.min(3.2, c.ease + 0.15);
    c.interval = Math.max(2, Math.round(((c.interval || 1) * c.ease * 1.35)));
    c.due = now + c.interval * DAY;
  } else {
    if (!c.interval) c.interval = 1;
    else if (c.interval <= 1) c.interval = 3;
    else c.interval = Math.max(2, Math.round(c.interval * c.ease));
    c.due = now + c.interval * DAY;
  }
  saveStore();
  quiz.index += 1;
  quiz.selected = new Set();
  quiz.revealed = false;
  quiz.result = null;
  if (quiz.index >= quiz.queue.length) {
    quiz = null;
    view = 'done';
  } else {
    presentCurrent();
  }
  render();
}

app.addEventListener('click', ev => {
  const opt = ev.target.closest('[data-option]');
  if (opt && quiz && !quiz.revealed) {
    const letter = opt.dataset.option;
    if (letter === 'NONE') {
      quiz.selected.clear();
      quiz.selected.add('NONE');
    } else {
      quiz.selected.delete('NONE');
      if (quiz.selected.has(letter)) quiz.selected.delete(letter);
      else quiz.selected.add(letter);
    }
    render();
    return;
  }
  const rateBtn = ev.target.closest('[data-rate]');
  if (rateBtn) { rate(rateBtn.dataset.rate); return; }
  const reviewBtn = ev.target.closest('[data-review]');
  if (reviewBtn) { startQuiz('single', reviewBtn.dataset.review); return; }
  const actionEl = ev.target.closest('[data-action]');
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === 'home') { quiz = null; view = 'home'; render(); }
  if (action === 'library') { view = 'library'; render(); }
  if (action === 'settings') { view = 'settings'; render(); }
  if (action === 'start') startQuiz('due');
  if (action === 'errors') startQuiz('errors');
  if (action === 'all') startQuiz('all');
  if (action === 'validate') validateAnswer();
  if (action === 'quit') { quiz = null; view = 'home'; render(); }
  if (action === 'export') exportProgress();
  if (action === 'reset') resetProgress();
});
app.addEventListener('input', ev => {
  const lib = ev.target.closest('[data-lib]');
  if (lib) {
    library[lib.dataset.lib] = lib.value;
    render();
    return;
  }
  const setting = ev.target.closest('[data-setting]');
  if (setting) {
    store.settings.dailyNew = Math.max(1, Math.min(20, Number(setting.value || 1)));
    saveStore();
  }
});
function exportProgress() {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `enac-trainer-progression-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}
function resetProgress() {
  if (!confirm('Effacer toute la progression enregistrée sur ce téléphone ?')) return;
  store = structuredClone(defaultState);
  saveStore();
  quiz = null;
  view = 'home';
  render();
}

render();
