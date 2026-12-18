// google sheet içinde uzantılar > apps script'e yapıştırıyorum
// okurların monologları yeni satır olarak geliyor. sitede görünsün istediğimin "approved" kutusunu işaretliyorum

const SHEET_NAME = "Monologues";
const MAX_LENGTH = 1000;
const MAX_SHOWN = 200;

// siteden gelen monoloğu alıyor
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = (e && e.parameter && e.parameter.text) ? String(e.parameter.text) : "";
    const text = raw.trim().slice(0, MAX_LENGTH);
    if (!text) return json({ ok: false });
    const sheet = getSheet();
    sheet.appendRow([new Date(), text, false]);
    sheet.getRange(sheet.getLastRow(), 3).insertCheckboxes();
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// onayladığım monologları siteye gönderiyor, yeniden eskiye. saatleri hiç göndermiyor
function doGet() {
  const rows = getSheet().getDataRange().getValues().slice(1);
  const items = rows
    .filter(function (r) { return r[2] === true && String(r[1]).trim() !== ""; })
    .map(function (r) { return String(r[1]); })
    .reverse()
    .slice(0, MAX_SHOWN);
  return json({ ok: true, items: items });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["received", "monologue", "approved"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
