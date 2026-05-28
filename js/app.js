/* ================================================================
   KIU-Learners Pace v2 — Application Logic
   Roles: Student | Lecturer | Admin
   Kampala International University
   ================================================================ */

/* ─── CONFIG ─────────────────────────────────────────────────── */
const GAS_URL = "https://script.google.com/macros/s/AKfycbyaST4zy1A5_c9fzT0_-elG5c1nFcZzVJdLiqbKyCMKT5KaNYfj1QN0MH2Clhsk_Pd1/exec";
const ADMIN_USER = "kiu.admin";
const ADMIN_PASS = "KIU@Admin2025!";
const SESSION_KEY = "KIULP_SESSION_V2";
const PROGRESS_KEY = "KIULP_PROGRESS_V2";
const DEMO_KEY = "KIULP_DEMO_V2";

/* ─── GLOBALS ────────────────────────────────────────────────── */
let SESSION = null;
let PROGRESS = {};

/* ─── UTILS ──────────────────────────────────────────────────── */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const $ = id => document.getElementById(id);
const toast = {
  show(msg, type = "success", dur = 3400) {
    const t = document.createElement("div");
    t.className = `toast ${type}`;
    t.textContent = msg;
    ($("toast-area") || document.body).appendChild(t);
    setTimeout(() => t.remove(), dur);
  },
  success: msg => toast.show(msg, "success"),
  error:   msg => toast.show(msg, "error", 4500),
  warn:    msg => toast.show(msg, "warn", 4000),
  info:    msg => toast.show(msg, "info"),
};

function saveSession(s) {
  SESSION = s;
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
  catch (e) {
    try { localStorage.removeItem(PROGRESS_KEY); localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
    catch (e2) { /* ignore */ }
  }
}
function loadSession() {
  try { SESSION = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { SESSION = null; }
  return SESSION;
}
function clearSession() {
  SESSION = null; PROGRESS = {};
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(PROGRESS_KEY);
}
function saveProgress() {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(PROGRESS)); }
  catch (e) {
    try { localStorage.removeItem(DEMO_KEY); localStorage.setItem(PROGRESS_KEY, JSON.stringify(PROGRESS)); }
    catch { /* ignore */ }
  }
}
function loadProgress() {
  try { PROGRESS = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; } catch { PROGRESS = {}; }
}

/* ─── API ────────────────────────────────────────────────────── */
async function apiCall(action, data = {}) {
  try {
    const body = { action, ...data };
    const res = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const json = await res.json();
    if (json?.error) throw new Error(json.error);
    return json;
  } catch (e) {
    console.warn("API:", e.message);
    return null;
  }
}

/* ─── SCREEN ROUTER ─────────────────────────────────────────── */
function show(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = $(screenId);
  if (el) el.classList.add("active");
}

/* ─── SPLASH ─────────────────────────────────────────────────── */
function initSplash() {
  const bar = $("splash-bar");
  if (bar) {
    let w = 0;
    const iv = setInterval(() => {
      w = Math.min(w + Math.random() * 18, 100);
      bar.style.width = w + "%";
      if (w >= 100) { clearInterval(iv); setTimeout(afterSplash, 300); }
    }, 60);
  } else { setTimeout(afterSplash, 600); }
}
function afterSplash() {
  const s = loadSession();
  if (s) {
    SESSION = s; loadProgress();
    routeByRole();
  } else {
    show("screen-login");
  }
}

/* ─── LOGIN ──────────────────────────────────────────────────── */
let loginTab = "student";
function setLoginTab(tab) {
  loginTab = tab;
  document.querySelectorAll(".login-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".login-panel").forEach(p => p.classList.toggle("active", p.id === "login-" + tab));
}
window.setLoginTab = setLoginTab;

async function loginStudent() {
  const sid = $("student-sid").value.trim();
  const name = $("student-name").value.trim();
  if (!sid || !name) return toast.error("Please enter your Student ID and Full Name.");
  $("btn-student-login").disabled = true;
  $("btn-student-login").textContent = "Signing in…";

  let data = await apiCall("getStudent", { sid });
  if (!data) {
    data = { sid, name, role: "student", progress: {}, isNew: true };
    await apiCall("saveStudent", { sid, name });
  } else if (data.name && data.name.toLowerCase() !== name.toLowerCase()) {
    $("btn-student-login").disabled = false; $("btn-student-login").textContent = "Sign In";
    return toast.error("Name does not match our records for this Student ID.");
  }

  saveSession({ sid, name: data.name || name, role: "student", isAdmin: false, isLecturer: false });
  loadProgress();
  await apiCall("addLog", { type: "LOGIN", sid, name: SESSION.name });
  $("btn-student-login").disabled = false; $("btn-student-login").textContent = "Sign In";
  routeByRole();
}

async function loginLecturer() {
  const username = $("lec-username").value.trim();
  const password = $("lec-password").value;
  if (!username || !password) return toast.error("Enter your username and password.");
  $("btn-lec-login").disabled = true; $("btn-lec-login").textContent = "Signing in…";

  const data = await apiCall("getLecturer", { username });
  if (!data || data.password !== btoa(password)) {
    $("btn-lec-login").disabled = false; $("btn-lec-login").textContent = "Sign In";
    return toast.error("Invalid username or password.");
  }

  saveSession({ username, name: data.name, role: "lecturer", allocatedUnits: data.allocatedUnits || [], isAdmin: false, isLecturer: true });
  loadProgress();
  $("btn-lec-login").disabled = false; $("btn-lec-login").textContent = "Sign In";
  routeByRole();
}

function loginAdmin() {
  const u = $("admin-username").value.trim();
  const p = $("admin-password").value;
  if (u !== ADMIN_USER || p !== ADMIN_PASS) return toast.error("Invalid administrator credentials.");
  saveSession({ username: ADMIN_USER, name: "Administrator", role: "admin", isAdmin: true, isLecturer: false });
  loadProgress();
  routeByRole();
}

window.loginStudent = loginStudent;
window.loginLecturer = loginLecturer;
window.loginAdmin = loginAdmin;

function logout() {
  clearSession();
  show("screen-login");
  setLoginTab("student");
  toast.info("You have been signed out.");
}
window.logout = logout;

function routeByRole() {
  if (!SESSION) return show("screen-login");
  if (SESSION.role === "admin") { buildAdminDash(); show("screen-admin"); }
  else if (SESSION.role === "lecturer") { buildLecturerDash(); show("screen-lecturer"); }
  else { buildStudentDash(); show("screen-student"); }
}

/* ═══════════════════════════════════════════════════════════════
   STUDENT SECTION
═══════════════════════════════════════════════════════════════ */
let currentUnit = null;
let currentModule = null;
let quizState = null;

function buildStudentDash() {
  const hdr = $("student-header-name");
  if (hdr) hdr.textContent = SESSION.name;
  buildUnitSelector();
}

/* ── Unit selector (main student dashboard) ── */
function buildUnitSelector() {
  const grid = $("units-grid");
  if (!grid) return;
  grid.innerHTML = window.UNITS.map(u => {
    const prog = getUnitProgress(u.id);
    const pct = prog.totalModules ? Math.round((prog.completedModules / prog.totalModules) * 100) : 0;
    return `<div class="unit-card" onclick="openUnit('${u.id}')" style="--unit-color:${u.color}">
      <div class="unit-card-icon">${u.icon}</div>
      <div class="unit-card-body">
        <div class="unit-card-code">${esc(u.code)}</div>
        <div class="unit-card-title">${esc(u.title)}</div>
        <div class="unit-card-desc">${esc(u.description)}</div>
        <div class="unit-progress-bar-wrap">
          <div class="unit-progress-bar" style="width:${pct}%;background:${u.color}"></div>
        </div>
        <div class="unit-progress-label">${prog.completedModules}/${prog.totalModules} modules · ${pct}% complete</div>
      </div>
    </div>`;
  }).join("");
  // Stats
  const totalMods = window.UNITS.reduce((s,u) => s + u.modules.length, 0);
  const doneMods = window.UNITS.reduce((s,u) => s + getUnitProgress(u.id).completedModules, 0);
  setInner("stat-total-units", window.UNITS.length);
  setInner("stat-completed-mods", `${doneMods}/${totalMods}`);
  setInner("stat-student-id", SESSION.sid);
  show("screen-student");
  $("unit-dash")?.classList.remove("active-panel");
  $("unit-selector")?.classList.add("active-panel");
}

function setInner(id, val) { const e = $(id); if (e) e.textContent = val; }

function getUnitProgress(unitId) {
  const unit = window.UNITS.find(u => u.id === unitId);
  if (!unit) return { totalModules: 0, completedModules: 0 };
  const up = (PROGRESS[unitId] || {});
  const completed = unit.modules.filter(m => up[m.id]?.quizPassed).length;
  return { totalModules: unit.modules.length, completedModules: completed };
}

function openUnit(unitId) {
  currentUnit = window.UNITS.find(u => u.id === unitId);
  if (!currentUnit) return;
  buildUnitDash();
  $("unit-selector")?.classList.remove("active-panel");
  $("unit-dash")?.classList.add("active-panel");
  $("module-reader")?.classList.remove("active-panel");
  $("quiz-panel")?.classList.remove("active-panel");
  $("practical-panel")?.classList.remove("active-panel");
}
window.openUnit = openUnit;

function buildUnitDash() {
  const u = currentUnit;
  setInner("unit-dash-title", `${u.icon} ${u.code}: ${u.title}`);
  setInner("unit-dash-desc", u.description);
  const header = $("unit-dash-header");
  if (header) header.style.borderColor = u.color;

  const up = PROGRESS[u.id] || {};
  const list = $("module-list");
  if (!list) return;

  list.innerHTML = u.modules.map((m, idx) => {
    const mProg = up[m.id] || {};
    const isLocked = idx > 0 && !(up[u.modules[idx - 1].id]?.quizPassed);
    const passed = mProg.quizPassed;
    const inProgress = mProg.started && !passed;
    const status = passed ? "done" : isLocked ? "locked" : inProgress ? "inprog" : "open";
    const statusLabel = { done: "✅ Completed", locked: "🔒 Locked", inprog: "📖 In Progress", open: "▶ Start" }[status];
    return `<div class="module-list-item status-${status}" onclick="${isLocked ? `toast.warn('Complete module ${idx} first.')` : `startModule(${m.id})`}">
      <div class="mod-icon">${m.icon}</div>
      <div class="mod-info">
        <div class="mod-title">Module ${m.id}: ${esc(m.title)}</div>
        <div class="mod-desc">${esc(m.description)}</div>
        <div class="mod-meta">${esc(m.duration)} · ${m.outcomes.length} outcomes</div>
      </div>
      <div class="mod-status-badge ${status}">${statusLabel}</div>
    </div>`;
  }).join("");

  // Practical section
  const pracDiv = $("unit-practical-preview");
  if (pracDiv) {
    const sub = up._practical;
    pracDiv.innerHTML = `<div class="practical-card" style="border-color:${u.color}">
      <div class="practical-icon">📝</div>
      <div>
        <div class="practical-title">${esc(u.practical.title)}</div>
        <div class="practical-status">${sub ? `<span class="badge-submitted">✅ Submitted ${sub.submittedAt ? `· ${new Date(sub.submittedAt).toLocaleDateString()}` : ''}</span>${sub.grade != null ? `<span class="badge-graded">Grade: ${esc(sub.grade)}/100</span>` : '<span class="badge-pending">⏳ Awaiting marking</span>'}` : '<span class="badge-pending">Not yet submitted</span>'}</div>
      </div>
      <button class="btn-practical" onclick="openPractical()" style="background:${u.color}">${sub ? "View Submission" : "Attempt Practical"}</button>
    </div>`;
  }
}
window.buildUnitDash = buildUnitDash;

function backToUnits() {
  currentUnit = null;
  buildUnitSelector();
}
window.backToUnits = backToUnits;

/* ── Module Reader ── */
async function startModule(modId) {
  if (!currentUnit) return;
  currentModule = currentUnit.modules.find(m => m.id === modId);
  if (!currentModule) return;

  // Mark started
  if (!PROGRESS[currentUnit.id]) PROGRESS[currentUnit.id] = {};
  if (!PROGRESS[currentUnit.id][modId]) PROGRESS[currentUnit.id][modId] = {};
  PROGRESS[currentUnit.id][modId].started = true;
  saveProgress();

  const panel = $("module-reader");
  if (!panel) return;

  panel.innerHTML = `
    <div class="reader-header" style="background:${currentUnit.color}">
      <button class="btn-back" onclick="showUnitDash()">← Back</button>
      <div>
        <div class="reader-unit-label">${esc(currentUnit.code)}</div>
        <div class="reader-mod-title">${currentModule.icon} Module ${currentModule.id}: ${esc(currentModule.title)}</div>
      </div>
      <div class="reader-meta">${esc(currentModule.duration)}</div>
    </div>
    <div class="reader-outcomes">
      <strong>🎯 Learning Outcomes:</strong>
      <ul>${currentModule.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
    </div>
    <div class="reader-body">${currentModule.content}</div>
    <div class="reader-footer">
      <button class="btn-primary" style="background:${currentUnit.color}" onclick="startQuiz()">📝 Take Quiz →</button>
    </div>`;

  $("unit-dash")?.classList.remove("active-panel");
  $("module-reader")?.classList.add("active-panel");
  window.scrollTo(0, 0);
}
window.startModule = startModule;

function showUnitDash() {
  $("module-reader")?.classList.remove("active-panel");
  $("quiz-panel")?.classList.remove("active-panel");
  $("unit-dash")?.classList.add("active-panel");
  buildUnitDash();
}
window.showUnitDash = showUnitDash;

/* ── Quiz ── */
function startQuiz() {
  if (!currentModule) return;
  quizState = {
    questions: [...currentModule.quiz],
    current: 0,
    answers: {},
    score: 0,
    hintUsed: false,
    startTime: Date.now()
  };
  renderQuizQuestion();
  $("module-reader")?.classList.remove("active-panel");
  $("quiz-panel")?.classList.add("active-panel");
  window.scrollTo(0, 0);
}
window.startQuiz = startQuiz;

function renderQuizQuestion() {
  const panel = $("quiz-panel");
  if (!panel || !quizState) return;
  const { questions, current } = quizState;
  const q = questions[current];
  const total = questions.length;
  const answered = quizState.answers[q.id];

  panel.innerHTML = `
    <div class="quiz-header" style="background:${currentUnit.color}">
      <button class="btn-back" onclick="showUnitDash()">✕ Exit Quiz</button>
      <div class="quiz-progress-info">Question ${current + 1} of ${total}</div>
      <div class="quiz-score-info">Score: ${quizState.score}/${total}</div>
    </div>
    <div class="quiz-progress-bar-wrap"><div class="quiz-progress-bar" style="width:${((current)/total)*100}%;background:${currentUnit.color}"></div></div>
    <div class="quiz-body">
      <div class="quiz-question">${esc(q.question)}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => {
          let cls = "quiz-opt";
          if (answered !== undefined) {
            if (i === q.correct) cls += " correct";
            else if (i === answered) cls += " wrong";
          }
          return `<button class="quiz-opt ${cls}" onclick="selectAnswer(${i})" ${answered !== undefined ? "disabled" : ""}>${esc(opt)}</button>`;
        }).join("")}
      </div>
      ${answered !== undefined ? `<div class="quiz-explanation"><strong>${answered === q.correct ? "✅ Correct!" : "❌ Incorrect."}</strong> ${esc(q.explanation)}</div>` : ""}
      ${answered === undefined && !quizState.hintUsed ? `<button class="btn-hint" onclick="useHint()">💡 Show Hint</button>` : ""}
      ${quizState.hintShowing && answered === undefined ? `<div class="quiz-hint">💡 ${esc(q.hint)} — <a href="#${esc(q.hintSection)}" class="hint-link" onclick="openHintSection('${esc(q.hintSection)}')">Go to section</a></div>` : ""}
      ${answered !== undefined ? `<button class="btn-primary" style="background:${currentUnit.color}" onclick="nextQuestion()">
        ${current + 1 < total ? "Next Question →" : "See Results →"}
      </button>` : ""}
    </div>`;
}

window.selectAnswer = function(idx) {
  if (!quizState) return;
  const q = quizState.questions[quizState.current];
  quizState.answers[q.id] = idx;
  if (idx === q.correct) quizState.score++;
  quizState.hintShowing = false;
  renderQuizQuestion();
};

window.useHint = function() {
  quizState.hintUsed = true; quizState.hintShowing = true;
  renderQuizQuestion();
};

window.openHintSection = function(secId) {
  showUnitDash(); setTimeout(() => startModule(currentModule.id), 100);
};

window.nextQuestion = function() {
  quizState.current++;
  quizState.hintUsed = false; quizState.hintShowing = false;
  if (quizState.current >= quizState.questions.length) {
    showQuizResults();
  } else {
    renderQuizQuestion();
  }
};

async function showQuizResults() {
  const panel = $("quiz-panel");
  if (!panel) return;
  const { score, questions } = quizState;
  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  const passed = pct >= 60;
  const timeTaken = Math.round((Date.now() - quizState.startTime) / 1000);

  if (passed) {
    if (!PROGRESS[currentUnit.id]) PROGRESS[currentUnit.id] = {};
    if (!PROGRESS[currentUnit.id][currentModule.id]) PROGRESS[currentUnit.id][currentModule.id] = {};
    PROGRESS[currentUnit.id][currentModule.id].quizPassed = true;
    PROGRESS[currentUnit.id][currentModule.id].score = pct;
    PROGRESS[currentUnit.id][currentModule.id].completedAt = new Date().toISOString();
    saveProgress();
    await apiCall("addLog", { type: "QUIZ_PASS", sid: SESSION.sid, unitId: currentUnit.id, modId: currentModule.id, score: pct });
  }

  panel.innerHTML = `
    <div class="quiz-result-header" style="background:${passed ? currentUnit.color : '#b91c1c'}">
      <div class="quiz-result-icon">${passed ? "🏆" : "📚"}</div>
      <div class="quiz-result-title">${passed ? "Module Complete!" : "Keep Practising"}</div>
      <div class="quiz-result-score">${score}/${total} · ${pct}%</div>
      <div class="quiz-result-time">⏱ ${timeTaken}s</div>
    </div>
    <div class="quiz-result-body">
      ${passed ? `<p class="result-msg success">✅ Well done! You've passed this module with ${pct}%. The next module is now unlocked.</p>` : `<p class="result-msg fail">You scored ${pct}%. A minimum of 60% is required to pass. Please re-read the module and try again.</p>`}
      <div class="result-breakdown">${questions.map(q => {
        const ans = quizState.answers[q.id];
        return `<div class="result-item ${ans === q.correct ? 'correct' : 'wrong'}">
          <span class="result-q-icon">${ans === q.correct ? "✅" : "❌"}</span>
          <span>${esc(q.question)}</span>
        </div>`;
      }).join("")}</div>
    </div>
    <div class="quiz-result-footer">
      ${!passed ? `<button class="btn-secondary" onclick="startQuiz()">🔄 Retry Quiz</button>` : ""}
      <button class="btn-primary" style="background:${currentUnit.color}" onclick="showUnitDash()">
        ${passed ? "Continue to Next Module →" : "Back to Unit"}
      </button>
    </div>`;
}

/* ── Practical ── */
async function openPractical() {
  if (!currentUnit) return;
  const panel = $("practical-panel");
  if (!panel) return;

  // Fetch question from lecturer/API
  const qData = await apiCall("getPracticalQuestion", { unitId: currentUnit.id });
  const up = PROGRESS[currentUnit.id] || {};
  const sub = up._practical || null;

  const hasQuestion = qData && qData.question;
  const allModulesDone = currentUnit.modules.every(m => up[m.id]?.quizPassed);

  panel.innerHTML = `
    <div class="practical-header" style="background:${currentUnit.color}">
      <button class="btn-back" onclick="showUnitDash()">← Back</button>
      <div>
        <div class="practical-unit-label">${esc(currentUnit.code)}</div>
        <div class="practical-panel-title">📝 ${esc(currentUnit.practical.title)}</div>
      </div>
    </div>
    <div class="practical-body">
      ${!allModulesDone ? `<div class="practical-locked-msg">🔒 Complete all ${currentUnit.modules.length} modules before attempting the practical assessment.</div>` :
        !hasQuestion ? `<div class="practical-no-question">⏳ No practical question has been posted for this unit yet. Check back after your lecturer publishes it.</div>` :
        sub ? renderPracticalView(sub, qData) : renderPracticalForm(qData)}
    </div>`;

  $("unit-dash")?.classList.remove("active-panel");
  $("module-reader")?.classList.remove("active-panel");
  $("practical-panel")?.classList.add("active-panel");
  window.scrollTo(0, 0);
}
window.openPractical = openPractical;

function renderPracticalForm(qData) {
  return `<div class="practical-question-card">
    <div class="pq-label">📋 Practical Question</div>
    <div class="pq-title">${esc(qData.title || "")}</div>
    <div class="pq-instructions">${qData.instructions || ""}</div>
    ${qData.dueDate ? `<div class="pq-due">📅 Due: ${esc(qData.dueDate)}</div>` : ""}
  </div>
  <div class="practical-form-card">
    <h3>✍ Your Answer</h3>
    <textarea id="prac-answer" class="practical-textarea" placeholder="Type your answer here (minimum 100 words)…" rows="10"></textarea>
    <h3>🔗 Supporting File (Optional)</h3>
    <p class="practical-file-hint">Upload your file to <strong>Google Drive</strong> and paste the shareable link below.</p>
    <input id="prac-link" type="url" class="practical-link-input" placeholder="https://drive.google.com/…" />
    <button class="btn-primary" style="background:${currentUnit.color}" onclick="submitPractical()">📤 Submit Practical</button>
  </div>`;
}

function renderPracticalView(sub, qData) {
  return `<div class="practical-question-card">
    <div class="pq-label">📋 Practical Question</div>
    <div class="pq-title">${esc(qData?.title || "")}</div>
  </div>
  <div class="practical-submission-view">
    <h3>✅ Your Submission</h3>
    <div class="sub-meta">Submitted: ${sub.submittedAt ? new Date(sub.submittedAt).toLocaleString() : "—"}</div>
    <div class="sub-answer"><strong>Answer:</strong><br>${esc(sub.textAnswer)}</div>
    ${sub.driveLink ? `<div class="sub-link"><strong>File:</strong> <a href="${esc(sub.driveLink)}" target="_blank">View file ↗</a></div>` : ""}
    ${sub.grade != null ? `<div class="sub-result">
      <div class="sub-grade">Grade: <strong>${esc(sub.grade)}/100</strong></div>
      <div class="sub-feedback">${esc(sub.feedback || "No feedback provided.")}</div>
    </div>` : `<div class="sub-pending">⏳ Awaiting marking by lecturer.</div>`}
  </div>`;
}

async function submitPractical() {
  const answer = $("prac-answer")?.value.trim();
  const link = $("prac-link")?.value.trim();
  if (!answer || answer.split(" ").length < 20) return toast.error("Please provide a more detailed answer (at least 20 words).");

  const btn = document.querySelector(".practical-body .btn-primary");
  if (btn) { btn.disabled = true; btn.textContent = "Submitting…"; }

  const submission = {
    studentId: SESSION.sid,
    studentName: SESSION.name,
    unitId: currentUnit.id,
    unitTitle: currentUnit.title,
    textAnswer: answer,
    driveLink: link,
    submittedAt: new Date().toISOString(),
    grade: null,
    feedback: null
  };

  if (!PROGRESS[currentUnit.id]) PROGRESS[currentUnit.id] = {};
  PROGRESS[currentUnit.id]._practical = submission;
  saveProgress();

  const res = await apiCall("saveSubmission", submission);
  toast.success("✅ Practical submitted successfully!");
  await apiCall("addLog", { type: "PRACTICAL_SUBMIT", sid: SESSION.sid, unitId: currentUnit.id });
  openPractical();
}
window.submitPractical = submitPractical;


/* ═══════════════════════════════════════════════════════════════
   LECTURER SECTION
═══════════════════════════════════════════════════════════════ */
let lecCurrentUnit = null;

async function buildLecturerDash() {
  const hdr = $("lecturer-header-name");
  if (hdr) hdr.textContent = SESSION.name;
  buildLecturerUnits();
}

function buildLecturerUnits() {
  const container = $("lec-units-container");
  if (!container) return;
  const allocated = (SESSION.allocatedUnits || []);
  const units = window.UNITS.filter(u => allocated.includes(u.id));

  if (units.length === 0) {
    container.innerHTML = `<div class="empty-state">⏳ No units allocated yet. Please contact the Administrator.</div>`;
    return;
  }

  container.innerHTML = units.map(u => `
    <div class="lec-unit-card" onclick="openLecUnit('${u.id}')" style="border-color:${u.color}">
      <div class="lec-unit-icon" style="background:${u.color}">${u.icon}</div>
      <div class="lec-unit-info">
        <div class="lec-unit-code">${esc(u.code)}</div>
        <div class="lec-unit-title">${esc(u.title)}</div>
      </div>
      <div class="lec-unit-arrow">→</div>
    </div>`).join("");

  $("lec-units-view")?.classList.add("active-panel");
  $("lec-unit-detail")?.classList.remove("active-panel");
}
window.buildLecturerUnits = buildLecturerUnits;

async function openLecUnit(unitId) {
  lecCurrentUnit = window.UNITS.find(u => u.id === unitId);
  if (!lecCurrentUnit) return;

  const detail = $("lec-unit-detail");
  if (!detail) return;

  setInner("lec-detail-title", `${lecCurrentUnit.icon} ${lecCurrentUnit.code}: ${lecCurrentUnit.title}`);
  const hdr = $("lec-detail-header");
  if (hdr) hdr.style.borderColor = lecCurrentUnit.color;

  await loadLecStudents();
  await loadLecPractical();

  $("lec-units-view")?.classList.remove("active-panel");
  $("lec-unit-detail")?.classList.add("active-panel");
}
window.openLecUnit = openLecUnit;

async function loadLecStudents() {
  const tbody = $("lec-students-tbody");
  if (!tbody || !lecCurrentUnit) return;
  tbody.innerHTML = `<tr><td colspan="5" class="loading-cell">Loading students…</td></tr>`;

  const data = await apiCall("getAllStudents");
  if (!data || !data.students) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">Could not load student data.</td></tr>`;
    return;
  }

  const rows = data.students.map(s => {
    const prog = s.progress?.[lecCurrentUnit.id] || {};
    const completed = lecCurrentUnit.modules.filter(m => prog[m.id]?.quizPassed).length;
    const pct = Math.round((completed / lecCurrentUnit.modules.length) * 100);
    const sub = prog._practical;
    return `<tr>
      <td>${esc(s.sid)}</td>
      <td>${esc(s.name)}</td>
      <td><div class="mini-progress-bar"><div style="width:${pct}%"></div></div> ${pct}%</td>
      <td>${completed}/${lecCurrentUnit.modules.length}</td>
      <td>${sub ? `<span class="badge ${sub.grade != null ? 'graded' : 'submitted'}">
        ${sub.grade != null ? `✅ Graded: ${sub.grade}/100` : "Submitted — mark pending"}
      </span>` : '<span class="badge not-submitted">Not submitted</span>'}</td>
    </tr>`;
  });

  tbody.innerHTML = rows.length ? rows.join("") : `<tr><td colspan="5" class="empty-cell">No students found for this unit.</td></tr>`;
}

async function loadLecPractical() {
  const container = $("lec-practical-container");
  if (!container || !lecCurrentUnit) return;

  const qData = await apiCall("getPracticalQuestion", { unitId: lecCurrentUnit.id });
  const submissions = await apiCall("getSubmissions", { unitId: lecCurrentUnit.id });

  const subs = submissions?.submissions || [];

  container.innerHTML = `
    <div class="lec-practical-question">
      <h4>📋 Posted Question</h4>
      ${qData ? `
        <div class="pq-title">${esc(qData.title)}</div>
        <div class="pq-instructions">${qData.instructions || ""}</div>
        ${qData.dueDate ? `<div class="pq-due">Due: ${esc(qData.dueDate)}</div>` : ""}
        <button class="btn-secondary btn-small" onclick="showPostQuestion(true)">✏ Edit Question</button>
      ` : `<div class="empty-state">No question posted yet.</div><button class="btn-primary" style="background:${lecCurrentUnit.color}" onclick="showPostQuestion(false)">+ Post Practical Question</button>`}
    </div>
    <div id="post-question-form" class="post-question-form" style="display:none">
      <h4>📝 ${qData ? "Edit" : "Post"} Practical Question</h4>
      <input id="pq-title-input" class="form-input" placeholder="Question title…" value="${esc(qData?.title || "")}" />
      <textarea id="pq-instructions-input" class="practical-textarea" rows="5" placeholder="Instructions and question details…">${esc(qData?.instructions || "")}</textarea>
      <input id="pq-due-input" class="form-input" type="date" value="${qData?.dueDate || ""}" />
      <div class="form-actions">
        <button class="btn-primary" style="background:${lecCurrentUnit.color}" onclick="saveQuestion()">💾 Save Question</button>
        <button class="btn-secondary" onclick="$('post-question-form').style.display='none'">Cancel</button>
      </div>
    </div>

    <div class="lec-submissions">
      <h4>📥 Submissions (${subs.length})</h4>
      ${subs.length === 0 ? `<div class="empty-state">No submissions yet.</div>` :
        subs.map((s, i) => `
          <div class="submission-card ${s.grade != null ? 'graded' : ''}">
            <div class="sub-card-header">
              <strong>${esc(s.studentName || s.studentId)}</strong>
              <span>${s.submittedAt ? new Date(s.submittedAt).toLocaleDateString() : ""}</span>
              ${s.grade != null ? `<span class="grade-badge">Grade: ${s.grade}/100</span>` : ""}
            </div>
            <div class="sub-card-answer">${esc(s.textAnswer?.substring(0,200))}${s.textAnswer?.length > 200 ? "…" : ""}</div>
            ${s.driveLink ? `<a href="${esc(s.driveLink)}" target="_blank" class="sub-file-link">📎 View File</a>` : ""}
            ${s.grade == null ? `<div class="grade-form">
              <input type="number" id="grade-${i}" min="0" max="100" placeholder="0–100" class="grade-input" />
              <textarea id="fb-${i}" class="grade-feedback" rows="2" placeholder="Feedback for student…"></textarea>
              <button class="btn-primary btn-small" style="background:${lecCurrentUnit.color}" onclick="gradeSubmission('${esc(s.id || s.studentId)}','${esc(s.studentId)}',${i})">✅ Submit Grade</button>
            </div>` : `<div class="grade-view"><strong>Grade:</strong> ${s.grade}/100<br><strong>Feedback:</strong> ${esc(s.feedback || "—")}</div>`}
          </div>`).join("")}
    </div>`;
}
window.loadLecPractical = loadLecPractical;

window.showPostQuestion = function(isEdit) {
  const f = $("post-question-form");
  if (f) f.style.display = "block";
};

window.saveQuestion = async function() {
  const title = $("pq-title-input")?.value.trim();
  const instructions = $("pq-instructions-input")?.value.trim();
  const dueDate = $("pq-due-input")?.value;
  if (!title || !instructions) return toast.error("Please fill in title and instructions.");
  const res = await apiCall("savePracticalQuestion", {
    unitId: lecCurrentUnit.id,
    title, instructions, dueDate,
    postedBy: SESSION.name, postedAt: new Date().toISOString()
  });
  if (res) { toast.success("Question saved!"); loadLecPractical(); }
  else toast.error("Could not save question.");
};

window.gradeSubmission = async function(subId, studentId, idx) {
  const grade = parseInt($(`grade-${idx}`)?.value);
  const feedback = $(`fb-${idx}`)?.value.trim();
  if (isNaN(grade) || grade < 0 || grade > 100) return toast.error("Enter a valid grade between 0 and 100.");

  const res = await apiCall("updateSubmission", {
    id: subId, studentId, unitId: lecCurrentUnit.id, grade, feedback,
    gradedBy: SESSION.name, gradedAt: new Date().toISOString()
  });
  if (res) { toast.success("Grade submitted!"); loadLecPractical(); }
  else toast.error("Could not save grade.");
};

function backToLecUnits() {
  $("lec-unit-detail")?.classList.remove("active-panel");
  $("lec-units-view")?.classList.add("active-panel");
}
window.backToLecUnits = backToLecUnits;


/* ═══════════════════════════════════════════════════════════════
   ADMIN SECTION
═══════════════════════════════════════════════════════════════ */
let adminTab = "overview";

async function buildAdminDash() {
  setInner("admin-header-name", SESSION.name);
  setAdminTab("overview");
  loadAdminOverview();
}

function setAdminTab(tab) {
  adminTab = tab;
  document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".admin-panel").forEach(p => p.classList.toggle("active", p.id === `admin-${tab}`));
}
window.setAdminTab = function(tab) {
  setAdminTab(tab);
  if (tab === "overview") loadAdminOverview();
  else if (tab === "students") loadAdminStudents();
  else if (tab === "lecturers") loadAdminLecturers();
  else if (tab === "logs") loadAdminLogs();
};

async function loadAdminOverview() {
  const data = await apiCall("getAllStudents");
  const lecData = await apiCall("getAllLecturers");
  const students = data?.students || [];
  const lecturers = lecData?.lecturers || [];

  setInner("admin-stat-students", students.length);
  setInner("admin-stat-lecturers", lecturers.length);
  setInner("admin-stat-units", window.UNITS.length);

  const grid = $("admin-units-overview");
  if (grid) {
    grid.innerHTML = window.UNITS.map(u => {
      const lec = lecturers.find(l => l.allocatedUnits?.includes(u.id));
      const unitStudents = students.filter(s => s.progress?.[u.id]);
      return `<div class="admin-unit-card" style="border-color:${u.color}">
        <div class="auc-icon" style="background:${u.color}">${u.icon}</div>
        <div class="auc-info">
          <div class="auc-code">${esc(u.code)}</div>
          <div class="auc-title">${esc(u.title)}</div>
          <div class="auc-stats">👨‍💻 ${unitStudents.length} students | 👩‍🏫 ${lec ? esc(lec.name) : "Unallocated"}</div>
        </div>
      </div>`;
    }).join("");
  }
}

async function loadAdminStudents() {
  const data = await apiCall("getAllStudents");
  const students = data?.students || [];
  const tbody = $("admin-students-tbody");
  if (!tbody) return;

  tbody.innerHTML = students.length ? students.map(s =>
    `<tr>
      <td>${esc(s.sid)}</td>
      <td>${esc(s.name)}</td>
      <td>${window.UNITS.map(u => {
        const prog = s.progress?.[u.id] || {};
        const done = u.modules.filter(m => prog[m.id]?.quizPassed).length;
        return `<span class="unit-prog-pill" style="background:${u.color}" title="${u.title}">${u.icon} ${done}/${u.modules.length}</span>`;
      }).join(" ")}</td>
    </tr>`).join("") : `<tr><td colspan="3" class="empty-cell">No students found.</td></tr>`;
}

async function loadAdminLecturers() {
  const data = await apiCall("getAllLecturers");
  const lecturers = data?.lecturers || [];
  const container = $("admin-lecturers-list");
  if (!container) return;

  container.innerHTML = lecturers.map(l => `
    <div class="lec-admin-card">
      <div class="lec-admin-info">
        <div class="lec-admin-name">${esc(l.name)}</div>
        <div class="lec-admin-user">@${esc(l.username)}</div>
        <div class="lec-admin-units">Units: ${(l.allocatedUnits || []).map(uid => {
          const u = window.UNITS.find(x => x.id === uid);
          return u ? `<span class="unit-badge" style="background:${u.color}">${u.icon} ${esc(u.code)}</span>` : "";
        }).join(" ") || "None allocated"}</div>
      </div>
      <button class="btn-secondary btn-small" onclick="showEditLecturer('${esc(l.username)}')">✏ Edit</button>
    </div>`).join("") || `<div class="empty-state">No lecturers created yet.</div>`;
}

window.showAddLecturerForm = function() {
  const f = $("add-lec-form");
  if (f) f.classList.toggle("hidden");
};

window.saveNewLecturer = async function() {
  const name = $("new-lec-name")?.value.trim();
  const username = $("new-lec-username")?.value.trim();
  const password = $("new-lec-password")?.value;
  const allocatedUnits = Array.from(document.querySelectorAll("#new-lec-units input:checked")).map(c => c.value);

  if (!name || !username || !password) return toast.error("Please fill in all required fields.");
  if (password.length < 8) return toast.error("Password must be at least 8 characters.");

  const res = await apiCall("saveLecturer", { name, username, password: btoa(password), allocatedUnits });
  if (res) { toast.success(`Lecturer ${name} created!`); loadAdminLecturers(); $("add-lec-form")?.classList.add("hidden"); }
  else toast.error("Could not create lecturer.");
};

window.showEditLecturer = async function(username) {
  const data = await apiCall("getLecturer", { username });
  if (!data) return toast.error("Could not load lecturer data.");

  const modal = $("edit-lec-modal");
  if (!modal) return;
  modal.classList.remove("hidden");

  $("edit-lec-name").value = data.name || "";
  $("edit-lec-username").value = username;
  $("edit-lec-new-password").value = "";

  // Populate unit checkboxes
  const checkboxes = modal.querySelectorAll("[data-unit-id]");
  checkboxes.forEach(cb => {
    cb.checked = (data.allocatedUnits || []).includes(cb.dataset.unitId);
  });
};

window.saveEditLecturer = async function() {
  const username = $("edit-lec-username")?.value.trim();
  const name = $("edit-lec-name")?.value.trim();
  const newPass = $("edit-lec-new-password")?.value;
  const allocatedUnits = Array.from($("edit-lec-modal").querySelectorAll("[data-unit-id]:checked")).map(c => c.dataset.unitId);

  const payload = { username, name, allocatedUnits };
  if (newPass) payload.password = btoa(newPass);

  const res = await apiCall("saveLecturer", payload);
  if (res) { toast.success("Lecturer updated!"); $("edit-lec-modal").classList.add("hidden"); loadAdminLecturers(); }
  else toast.error("Could not update lecturer.");
};

window.closeEditModal = function() {
  $("edit-lec-modal")?.classList.add("hidden");
};

async function loadAdminLogs() {
  const data = await apiCall("getLogs");
  const logs = data?.logs || [];
  const tbody = $("admin-logs-tbody");
  if (!tbody) return;
  tbody.innerHTML = logs.length ? logs.slice().reverse().slice(0, 200).map(l =>
    `<tr>
      <td>${l.timestamp ? new Date(l.timestamp).toLocaleString() : "—"}</td>
      <td><span class="log-type log-${(l.type||"").toLowerCase()}">${esc(l.type)}</span></td>
      <td>${esc(l.sid || l.user || "")}</td>
      <td>${esc(l.unitId || "")}</td>
      <td>${esc(l.score != null ? l.score + "%" : "")}</td>
    </tr>`).join("") : `<tr><td colspan="5" class="empty-cell">No activity logs yet.</td></tr>`;
}

window.clearAdminLogs = async function() {
  if (!confirm("Clear all activity logs? This cannot be undone.")) return;
  const res = await apiCall("clearLogs");
  if (res) { toast.success("Logs cleared."); loadAdminLogs(); }
  else toast.error("Could not clear logs.");
};

/* ─── INIT ────────────────────────────────────────────────────── */
window.addEventListener("DOMContentLoaded", () => {
  initSplash();
  setLoginTab("student");
});
