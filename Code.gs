/* ================================================================
   KIU-Learners Pace v2 — Google Apps Script Backend
   Sheets: Students | Lecturers | PracticalQuestions | Submissions | Logs
   ================================================================ */

const SS = SpreadsheetApp.getActiveSpreadsheet();

function getSheet(name) {
  return SS.getSheetByName(name) || SS.insertSheet(name);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const { action } = data;
  let result;
  try {
    if      (action === "getStudent")            result = getStudent(data);
    else if (action === "saveStudent")           result = saveStudent(data);
    else if (action === "getAllStudents")         result = getAllStudents();
    else if (action === "getLecturer")           result = getLecturer(data);
    else if (action === "saveLecturer")          result = saveLecturer(data);
    else if (action === "getAllLecturers")        result = getAllLecturers();
    else if (action === "getPracticalQuestion")  result = getPracticalQuestion(data);
    else if (action === "savePracticalQuestion") result = savePracticalQuestion(data);
    else if (action === "getSubmissions")        result = getSubmissions(data);
    else if (action === "saveSubmission")        result = saveSubmission(data);
    else if (action === "updateSubmission")      result = updateSubmission(data);
    else if (action === "addLog")               result = addLog(data);
    else if (action === "getLogs")              result = getLogs();
    else if (action === "clearLogs")            result = clearLogs();
    else result = { error: "Unknown action: " + action };
  } catch (err) {
    result = { error: err.message };
  }
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ── Students ── */
function getStudent({ sid }) {
  const sh = getSheet("Students");
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === sid) {
      return { sid: data[i][0], name: data[i][1], progress: safeJSON(data[i][2]) };
    }
  }
  return null;
}

function saveStudent({ sid, name }) {
  const sh = getSheet("Students");
  ensureHeaders(sh, ["SID","Name","Progress","CreatedAt"]);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === sid) {
      sh.getRange(i+1, 2).setValue(name);
      return { ok: true };
    }
  }
  sh.appendRow([sid, name, "{}", new Date().toISOString()]);
  return { ok: true };
}

function getAllStudents() {
  const sh = getSheet("Students");
  const data = sh.getDataRange().getValues();
  const students = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) students.push({ sid: data[i][0], name: data[i][1], progress: safeJSON(data[i][2]) });
  }
  return { students };
}

/* ── Lecturers ── */
function getLecturer({ username }) {
  const sh = getSheet("Lecturers");
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === username) {
      return { username: data[i][0], name: data[i][1], password: data[i][2], allocatedUnits: safeJSON(data[i][3]) };
    }
  }
  return null;
}

function saveLecturer({ username, name, password, allocatedUnits }) {
  const sh = getSheet("Lecturers");
  ensureHeaders(sh, ["Username","Name","Password","AllocatedUnits","CreatedAt"]);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === username) {
      if (name) sh.getRange(i+1, 2).setValue(name);
      if (password) sh.getRange(i+1, 3).setValue(password);
      if (allocatedUnits !== undefined) sh.getRange(i+1, 4).setValue(JSON.stringify(allocatedUnits));
      return { ok: true };
    }
  }
  sh.appendRow([username, name, password, JSON.stringify(allocatedUnits || []), new Date().toISOString()]);
  return { ok: true };
}

function getAllLecturers() {
  const sh = getSheet("Lecturers");
  const data = sh.getDataRange().getValues();
  const lecturers = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) lecturers.push({ username: data[i][0], name: data[i][1], allocatedUnits: safeJSON(data[i][3]) });
  }
  return { lecturers };
}

/* ── Practical Questions ── */
function getPracticalQuestion({ unitId }) {
  const sh = getSheet("PracticalQuestions");
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === unitId) {
      return { unitId: data[i][0], title: data[i][1], instructions: data[i][2], dueDate: data[i][3], postedBy: data[i][4] };
    }
  }
  return null;
}

function savePracticalQuestion({ unitId, title, instructions, dueDate, postedBy, postedAt }) {
  const sh = getSheet("PracticalQuestions");
  ensureHeaders(sh, ["UnitID","Title","Instructions","DueDate","PostedBy","PostedAt"]);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === unitId) {
      sh.getRange(i+1, 1, 1, 6).setValues([[unitId, title, instructions, dueDate||"", postedBy||"", new Date().toISOString()]]);
      return { ok: true };
    }
  }
  sh.appendRow([unitId, title, instructions, dueDate||"", postedBy||"", postedAt||new Date().toISOString()]);
  return { ok: true };
}

/* ── Submissions ── */
function getSubmissions({ unitId, studentId }) {
  const sh = getSheet("Submissions");
  const data = sh.getDataRange().getValues();
  const submissions = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === unitId && (!studentId || data[i][0] === studentId)) {
      submissions.push({
        id: data[i][0] + "_" + data[i][1],
        studentId: data[i][0], studentName: data[i][2], unitId: data[i][1],
        textAnswer: data[i][3], driveLink: data[i][4], submittedAt: data[i][5],
        grade: data[i][6] !== "" ? data[i][6] : null,
        feedback: data[i][7] || "", gradedBy: data[i][8], gradedAt: data[i][9]
      });
    }
  }
  return { submissions };
}

function saveSubmission({ studentId, studentName, unitId, textAnswer, driveLink, submittedAt }) {
  const sh = getSheet("Submissions");
  ensureHeaders(sh, ["StudentID","UnitID","StudentName","TextAnswer","DriveLink","SubmittedAt","Grade","Feedback","GradedBy","GradedAt"]);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === studentId && data[i][1] === unitId) {
      sh.getRange(i+1, 4, 1, 3).setValues([[textAnswer, driveLink||"", submittedAt||new Date().toISOString()]]);
      return { ok: true };
    }
  }
  sh.appendRow([studentId, unitId, studentName||"", textAnswer, driveLink||"", submittedAt||new Date().toISOString(), "", "", "", ""]);
  return { ok: true };
}

function updateSubmission({ id, studentId, unitId, grade, feedback, gradedBy, gradedAt }) {
  const sh = getSheet("Submissions");
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === studentId && data[i][1] === unitId) {
      sh.getRange(i+1, 7, 1, 4).setValues([[grade, feedback||"", gradedBy||"", gradedAt||new Date().toISOString()]]);
      return { ok: true };
    }
  }
  return { error: "Submission not found" };
}

/* ── Logs ── */
function addLog(payload) {
  const sh = getSheet("Logs");
  ensureHeaders(sh, ["Timestamp","Type","SID","UnitID","ModID","Score","Extra"]);
  sh.appendRow([new Date().toISOString(), payload.type||"", payload.sid||"", payload.unitId||"", payload.modId||"", payload.score||"", payload.name||""]);
  return { ok: true };
}

function getLogs() {
  const sh = getSheet("Logs");
  const data = sh.getDataRange().getValues();
  const logs = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) logs.push({ timestamp: data[i][0], type: data[i][1], sid: data[i][2], unitId: data[i][3], modId: data[i][4], score: data[i][5] });
  }
  return { logs };
}

function clearLogs() {
  const sh = getSheet("Logs");
  const lastRow = sh.getLastRow();
  if (lastRow > 1) sh.deleteRows(2, lastRow - 1);
  return { ok: true };
}

/* ── Helpers ── */
function ensureHeaders(sh, headers) {
  if (sh.getLastRow() === 0) sh.appendRow(headers);
}
function safeJSON(str) {
  try { return typeof str === "string" ? JSON.parse(str) : (str || {}); } catch { return {}; }
}
