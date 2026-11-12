/**
 * ACCUPLACER Practice Room: results receiver for Google Sheets.
 * Paste this whole file into Extensions > Apps Script in your Google Sheet, then deploy it
 * as a Web app (Execute as: Me, Who has access: Anyone). See README for the exact steps.
 */
const SHEETS = {
  Attempts: ["Received", "Student", "Finished at", "Test", "Type", "Skills", "Correct", "Total", "Score %", "Minutes", "Attempt ID"],
  Answers:  ["Attempt ID", "Student", "Finished at", "Test", "Question ID", "Skill", "Question", "Her answer", "Correct answer", "Correct?", "Seconds"],
  Activity: ["Received", "Student", "Action", "Detail"]
};

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(SHEETS[name]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, SHEETS[name].length).setFontWeight("bold");
  }
  return sh;
}

/** Run this once from the editor to create the three tabs. */
function setup() {
  Object.keys(SHEETS).forEach(sheet_);
}

function alreadySaved_(id) {
  const sh = sheet_("Attempts");
  const last = sh.getLastRow();
  if (last < 2) return false;
  return sh.getRange(2, 11, last - 1, 1).getValues().some(function (r) { return r[0] === id; });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const student = String(d.student || "").slice(0, 60);
    if (d.type === "attempt") {
      const a = d.attempt;
      if (alreadySaved_(a.id)) return out_("duplicate");
      sheet_("Attempts").appendRow([new Date(), student, new Date(a.finishedAt), a.test, a.type, a.skills,
        a.correct, a.total, a.pct, a.minutes, a.id]);
      const rows = (a.answers || []).map(function (x) {
        return [a.id, student, new Date(a.finishedAt), a.test, x.q, x.skill, x.question, x.chosen, x.answer,
          x.right ? "Yes" : "No", x.secs];
      });
      if (rows.length) {
        const sh = sheet_("Answers");
        sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
      }
    } else if (d.type === "activity") {
      sheet_("Activity").appendRow([new Date(), student, d.action, d.detail]);
    }
    return out_("ok");
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out_("The ACCUPLACER results receiver is running.");
}

function out_(text) {
  return ContentService.createTextOutput(text);
}
