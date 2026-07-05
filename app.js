// ============================================================
// VetGI Trainer — app.js
// ============================================================

const STR = {
  es: {
    appName: "VetGI Trainer",
    tagline: "Patologías digestivas: protocolos, dosis, vocabulario e inglés clínico",
    home: "Inicio", quiz: "Quiz", vocab: "Vocabulario",
    back: "Atrás",
    tabSummary: "Resumen", tabClues: "Claves clínicas", tabDiff: "Diagnóstico diferencial", tabTests: "Pruebas",
    tabTreatment: "Tratamiento", tabFollowUp: "Seguimiento", tabVocab: "Vocabulario",
    tabQuiz: "Quiz", tabScenario: "Consulta (EN)",
    anatomyTitle: "Anatomía y fisiología, fácil de entender", labCluesTitle: "Pistas de laboratorio: ¿por dónde van los tiros?",
    symptoms: "Síntomas", sources: "Fuentes", disclaimer: "Contenido de referencia clínica basado en bibliografía citada. Verifica siempre dosis y protocolos con el formulario vigente antes de aplicarlos.",
    quizStart: "Comenzar quiz", quizNext: "Siguiente", quizFinish: "Ver resultado", quizRetry: "Repetir quiz",
    quizScoreLabel: "de", quizCorrect: "correctas",
    scenarioNote: "Esta sección solo está disponible en inglés: practica cómo explicarías el caso a un propietario angloparlante.",
    keyPhrasesTitle: "Frases clave",
    vocabAllTitle: "Vocabulario completo",
    vocabPickPath: "Elige una patología para ver su vocabulario específico, o consulta todo el vocabulario combinado aquí.",
    searchPlaceholder: "Buscar patología...",
    homeHeroTitle: "Patologías digestivas",
    homeHeroSub: "Toca una patología para ver protocolo, diagnóstico diferencial, tratamiento, dosis, vocabulario y quiz.",
  },
  en: {
    appName: "VetGI Trainer",
    tagline: "Digestive pathologies: protocols, doses, vocabulary & clinical English",
    home: "Home", quiz: "Quiz", vocab: "Vocabulary",
    back: "Back",
    tabSummary: "Overview", tabClues: "Clinical clues", tabDiff: "Differential diagnosis", tabTests: "Tests",
    tabTreatment: "Treatment", tabFollowUp: "Follow-up", tabVocab: "Vocabulary",
    tabQuiz: "Quiz", tabScenario: "Client scenario",
    anatomyTitle: "Anatomy & physiology, made simple", labCluesTitle: "Lab clues: what's the smoking gun?",
    symptoms: "Symptoms", sources: "Sources", disclaimer: "Clinical reference content based on cited literature. Always verify doses and protocols against current formularies before applying them.",
    quizStart: "Start quiz", quizNext: "Next", quizFinish: "See result", quizRetry: "Retry quiz",
    quizScoreLabel: "of", quizCorrect: "correct",
    scenarioNote: "This section is only available in English: practise how you'd explain the case to an English-speaking owner.",
    keyPhrasesTitle: "Key phrases",
    vocabAllTitle: "Full vocabulary",
    vocabPickPath: "Pick a pathology to see its specific vocabulary, or browse the combined vocabulary here.",
    searchPlaceholder: "Search pathology...",
    homeHeroTitle: "Digestive Pathologies",
    homeHeroSub: "Tap a pathology to see the protocol, differentials, treatment, doses, vocabulary and quiz.",
  }
};

let state = {
  lang: localStorage.getItem("vetgi_lang") || "es",
  view: "home",          // home | detail | vocabAll
  pathId: null,
  tab: "summary",         // summary | diff | tests | treatment | followup | vocab | quiz | scenario
  quiz: {}                // per-pathology quiz progress { [pathId]: { idx, answers:[], selected:null } }
};

function t(key) { return STR[state.lang][key]; }
function findPath(id) { return PATHOLOGIES.find(p => p.id === id); }

function setLang(l) {
  state.lang = l;
  localStorage.setItem("vetgi_lang", l);
  render();
}

function goHome() { state.view = "home"; state.pathId = null; render(); window.scrollTo(0,0); }
function goVocabAll() { state.view = "vocabAll"; state.pathId = null; render(); window.scrollTo(0,0); }
function openPath(id, tab) { state.view = "detail"; state.pathId = id; state.tab = tab || "summary"; render(); window.scrollTo(0,0); }
function setTab(tab) { state.tab = tab; render(); window.scrollTo(0,0); }

// ---------------- Rendering ----------------

function render() {
  const root = document.getElementById("app");
  root.innerHTML = `
    ${renderTopbar()}
    ${state.tab === "detail-tabs-placeholder" ? "" : ""}
    <main id="main"></main>
    ${renderBottomNav()}
  `;
  const main = document.getElementById("main");

  if (state.view === "home") main.appendChild(renderHome());
  else if (state.view === "vocabAll") main.appendChild(renderVocabAll());
  else if (state.view === "detail") main.appendChild(renderDetail());

  attachTopbarEvents();
  attachBottomNavEvents();
}

function renderTopbar() {
  const showBack = state.view !== "home" || false;
  return `
  <div class="topbar">
    ${state.view === "home"
      ? `<div class="brand"><span class="brand-emoji">🐾</span> ${t("appName")}</div>`
      : `<button class="back-btn" id="backBtn">‹ ${t("back")}</button>`
    }
    <div class="lang-toggle">
      <button data-lang="es" class="${state.lang === "es" ? "active" : ""}">ES</button>
      <button data-lang="en" class="${state.lang === "en" ? "active" : ""}">EN</button>
    </div>
  </div>`;
}

function attachTopbarEvents() {
  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
  const backBtn = document.getElementById("backBtn");
  if (backBtn) backBtn.addEventListener("click", () => {
    if (state.view === "detail" && state.tab !== "summary") { setTab("summary"); }
    else goHome();
  });
}

function renderBottomNav() {
  return `
  <div class="bottomnav">
    <button data-nav="home" class="${state.view === "home" ? "active" : ""}"><span class="nav-icon">🏠</span>${t("home")}</button>
    <button data-nav="vocab" class="${state.view === "vocabAll" ? "active" : ""}"><span class="nav-icon">📖</span>${t("vocab")}</button>
  </div>`;
}

function attachBottomNavEvents() {
  document.querySelectorAll(".bottomnav button").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.nav === "home") goHome();
      else if (btn.dataset.nav === "vocab") goVocabAll();
    });
  });
}

function renderHome() {
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="hero">
      <h1>${t("homeHeroTitle")}</h1>
      <p>${t("homeHeroSub")}</p>
    </div>
    <div class="grid-list" id="pathList"></div>
  `;
  const list = wrap.querySelector("#pathList");
  PATHOLOGIES.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="icon">${p.icon}</div>
      <div class="body">
        <div class="title">${p.name[state.lang]}</div>
        <div class="subtitle">${p.summary[state.lang]}</div>
      </div>
      <div class="chevron">›</div>
    `;
    card.addEventListener("click", () => openPath(p.id, "summary"));
    list.appendChild(card);
  });
  return wrap;
}

function renderVocabAll() {
  const wrap = document.createElement("div");
  const heading = document.createElement("div");
  heading.className = "hero";
  heading.innerHTML = `<h1>${t("vocabAllTitle")}</h1><p>${t("vocabPickPath")}</p>`;
  wrap.appendChild(heading);

  PATHOLOGIES.forEach(p => {
    const section = document.createElement("div");
    section.innerHTML = `<div class="section-title">${p.icon} ${p.name[state.lang]}</div>`;
    const list = document.createElement("div");
    p.vocab.forEach(v => list.appendChild(vocabCardEl(v)));
    section.appendChild(list);
    wrap.appendChild(section);
  });
  return wrap;
}

function vocabCardEl(v) {
  const el = document.createElement("div");
  el.className = "vocab-card";
  const tipText = v.tip[state.lang] && v.tip[state.lang] !== "—" ? v.tip[state.lang] : (v.tip.en !== "—" ? v.tip.en : null);
  el.innerHTML = `
    <div class="vocab-en">${v.en}</div>
    <div class="vocab-es">${v.es}</div>
    ${tipText ? `<div class="vocab-tip">💡 ${tipText}</div>` : ""}
  `;
  return el;
}

function renderDetail() {
  const p = findPath(state.pathId);
  const wrap = document.createElement("div");

  const tabs = [
    { id: "summary", label: t("tabSummary") },
    { id: "clues", label: t("tabClues") },
    { id: "diff", label: t("tabDiff") },
    { id: "tests", label: t("tabTests") },
    { id: "treatment", label: t("tabTreatment") },
    { id: "followup", label: t("tabFollowUp") },
    { id: "vocab", label: t("tabVocab") },
    { id: "quiz", label: t("tabQuiz") },
    { id: "scenario", label: t("tabScenario") },
  ];

  const tabbar = document.createElement("div");
  tabbar.className = "tabbar";
  tabs.forEach(tb => {
    const b = document.createElement("button");
    b.className = "tab-btn" + (state.tab === tb.id ? " active" : "");
    b.textContent = tb.label;
    b.addEventListener("click", () => setTab(tb.id));
    tabbar.appendChild(b);
  });
  wrap.appendChild(tabbar);

  const content = document.createElement("div");
  content.style.marginTop = "18px";

  const heroTitle = document.createElement("div");
  heroTitle.className = "hero";
  heroTitle.innerHTML = `<h1>${p.icon} ${p.name[state.lang]}</h1>`;
  content.appendChild(heroTitle);

  if (state.tab === "summary") content.appendChild(renderSummaryTab(p));
  else if (state.tab === "clues") content.appendChild(renderCluesTab(p));
  else if (state.tab === "diff") content.appendChild(renderListTab(p.differentials));
  else if (state.tab === "tests") content.appendChild(renderListTab(p.tests));
  else if (state.tab === "treatment") content.appendChild(renderTreatmentTab(p));
  else if (state.tab === "followup") content.appendChild(renderListTab(p.followUp));
  else if (state.tab === "vocab") content.appendChild(renderVocabTab(p));
  else if (state.tab === "quiz") content.appendChild(renderQuizTab(p));
  else if (state.tab === "scenario") content.appendChild(renderScenarioTab(p));

  wrap.appendChild(content);
  return wrap;
}

function renderSourcesAndDisclaimer(p) {
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="sources-box">
      <div class="section-title">${t("sources")}</div>
      ${p.sources.map(s => `<div>— <a href="${s.url}" target="_blank" rel="noopener">${s.title}</a></div>`).join("")}
    </div>
    <div class="disclaimer">⚠️ ${t("disclaimer")}</div>
  `;
  return el;
}

function renderSummaryTab(p) {
  const el = document.createElement("div");
  el.innerHTML = `<div class="detail-summary">${p.summary[state.lang]}</div>`;
  const symptomsTitle = document.createElement("div");
  symptomsTitle.className = "section-title";
  symptomsTitle.textContent = t("symptoms");
  el.appendChild(symptomsTitle);
  const ul = document.createElement("ul");
  ul.className = "clean-list";
  p.symptoms[state.lang].forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.appendChild(li);
  });
  el.appendChild(ul);
  el.appendChild(renderSourcesAndDisclaimer(p));
  return el;
}

function renderCluesTab(p) {
  const el = document.createElement("div");
  const anatomyTitle = document.createElement("div");
  anatomyTitle.className = "section-title";
  anatomyTitle.textContent = "🧠 " + t("anatomyTitle");
  el.appendChild(anatomyTitle);

  const anatomyBox = document.createElement("div");
  anatomyBox.className = "detail-summary";
  anatomyBox.textContent = p.anatomyEli5[state.lang];
  el.appendChild(anatomyBox);

  const cluesTitle = document.createElement("div");
  cluesTitle.className = "section-title";
  cluesTitle.textContent = "🔍 " + t("labCluesTitle");
  el.appendChild(cluesTitle);

  const ul = document.createElement("ul");
  ul.className = "clean-list clue-list";
  p.labClues[state.lang].forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.appendChild(li);
  });
  el.appendChild(ul);
  return el;
}

function renderListTab(field) {
  const el = document.createElement("div");
  const ul = document.createElement("ul");
  ul.className = "clean-list";
  field[state.lang].forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.appendChild(li);
  });
  el.appendChild(ul);
  return el;
}

function renderTreatmentTab(p) {
  const el = document.createElement("div");
  const ul = document.createElement("ul");
  ul.className = "clean-list numbered";
  p.treatment[state.lang].forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.appendChild(li);
  });
  el.appendChild(ul);
  el.appendChild(renderSourcesAndDisclaimer(p));
  return el;
}

function renderVocabTab(p) {
  const el = document.createElement("div");
  p.vocab.forEach(v => el.appendChild(vocabCardEl(v)));
  return el;
}

// ---------------- Quiz ----------------

function getQuizState(pathId) {
  if (!state.quiz[pathId]) {
    state.quiz[pathId] = { started: false, idx: 0, selected: null, answers: [] };
  }
  return state.quiz[pathId];
}

function renderQuizTab(p) {
  const qs = getQuizState(p.id);
  const el = document.createElement("div");

  if (!qs.started) {
    el.innerHTML = `
      <div class="detail-summary" style="margin-bottom:18px;">
        ${state.lang === "es" ? `Pon a prueba lo aprendido sobre <b>${p.name.es}</b> con ${p.quiz.length} preguntas.` : `Test what you've learned about <b>${p.name.en}</b> with ${p.quiz.length} questions.`}
      </div>
      <button class="btn-primary" id="quizStartBtn">${t("quizStart")}</button>
    `;
    el.querySelector("#quizStartBtn").addEventListener("click", () => {
      qs.started = true; qs.idx = 0; qs.selected = null; qs.answers = [];
      render();
    });
    return el;
  }

  if (qs.idx >= p.quiz.length) {
    const correctCount = qs.answers.filter(a => a.correct).length;
    el.innerHTML = `
      <div class="quiz-result">
        <div class="score">${correctCount} ${t("quizScoreLabel")} ${p.quiz.length}</div>
        <p>${t("quizCorrect")}</p>
      </div>
      <div style="display:flex; justify-content:center;">
        <button class="btn-primary" id="quizRetryBtn">${t("quizRetry")}</button>
      </div>
    `;
    el.querySelector("#quizRetryBtn").addEventListener("click", () => {
      qs.started = false; qs.idx = 0; qs.selected = null; qs.answers = [];
      render();
    });
    return el;
  }

  const q = p.quiz[qs.idx];
  const progress = document.createElement("div");
  progress.className = "quiz-progress";
  for (let i = 0; i < p.quiz.length; i++) {
    const dot = document.createElement("div");
    dot.className = "dot" + (i < qs.idx ? " done" : i === qs.idx ? " current" : "");
    progress.appendChild(dot);
  }
  el.appendChild(progress);

  const qTitle = document.createElement("div");
  qTitle.className = "quiz-question";
  qTitle.textContent = q.q[state.lang];
  el.appendChild(qTitle);

  const optsWrap = document.createElement("div");
  optsWrap.className = "quiz-options";
  q.options[state.lang].forEach((optText, i) => {
    const opt = document.createElement("div");
    opt.className = "quiz-option";
    opt.textContent = optText;
    if (qs.selected !== null) {
      if (i === q.correct) opt.classList.add("correct");
      else if (i === qs.selected) opt.classList.add("wrong");
    }
    opt.addEventListener("click", () => {
      if (qs.selected !== null) return;
      qs.selected = i;
      qs.answers[qs.idx] = { correct: i === q.correct };
      render();
    });
    optsWrap.appendChild(opt);
  });
  el.appendChild(optsWrap);

  if (qs.selected !== null) {
    const expl = document.createElement("div");
    expl.className = "quiz-explanation";
    expl.textContent = q.explanation[state.lang];
    el.appendChild(expl);

    const nav = document.createElement("div");
    nav.className = "quiz-nav";
    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = (qs.idx === p.quiz.length - 1) ? t("quizFinish") : t("quizNext");
    btn.addEventListener("click", () => {
      qs.idx += 1;
      qs.selected = null;
      render();
    });
    nav.appendChild(btn);
    el.appendChild(nav);
  }

  return el;
}

// ---------------- Client scenario (EN only) ----------------

function renderScenarioTab(p) {
  const el = document.createElement("div");
  const note = document.createElement("div");
  note.className = "disclaimer";
  note.textContent = "🗣️ " + t("scenarioNote");
  el.appendChild(note);

  const title = document.createElement("div");
  title.className = "section-title";
  title.style.marginTop = "18px";
  title.textContent = p.clientScenario.title;
  el.appendChild(title);

  const dialogueWrap = document.createElement("div");
  dialogueWrap.style.marginTop = "12px";
  p.clientScenario.dialogue.forEach(line => {
    const row = document.createElement("div");
    const isVet = line.speaker === "Vet";
    row.className = "dialogue-line " + (isVet ? "vet" : "owner");
    row.innerHTML = `
      <div>
        <div class="speaker-label">${line.speaker}</div>
        <div class="bubble">${line.line}</div>
      </div>
    `;
    dialogueWrap.appendChild(row);
  });
  el.appendChild(dialogueWrap);

  const kpTitle = document.createElement("div");
  kpTitle.className = "section-title key-phrases";
  kpTitle.textContent = t("keyPhrasesTitle");
  el.appendChild(kpTitle);

  const chipsWrap = document.createElement("div");
  p.clientScenario.keyPhrases.forEach(kp => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = kp;
    chipsWrap.appendChild(chip);
  });
  el.appendChild(chipsWrap);

  return el;
}

// ---------------- Init ----------------

document.addEventListener("DOMContentLoaded", () => {
  render();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
});
