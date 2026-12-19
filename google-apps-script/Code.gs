/**
 * Cântece de Chitară: tabelul Google cu cântece.
 * Lipește tot fișierul în Extensii → Apps Script, schimbă CHEIE de mai jos,
 * apoi Implementează → Implementare nouă → Aplicație web
 * (Execută ca: Eu, Cine are acces: Oricine).
 */

// Codul pe care îl dai prietenilor care pot adăuga sau modifica cântece.
// Lasă "" dacă vrei ca oricine are aplicația să poată adăuga.
const CHEIE = "schimba-ma";

const FOAIE = "Cantece";
const COLOANE = ["id", "title", "artist", "category", "capo", "key", "body", "created", "updated"];

function foaie_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(FOAIE);
  if (!s) {
    s = ss.insertSheet(FOAIE);
    s.getRange("A:I").setNumberFormat("@"); // totul ca text: „2” rămâne „2”, versurile nu devin formule
    s.getRange(1, 1, 1, COLOANE.length).setValues([COLOANE]).setFontWeight("bold");
    s.setFrozenRows(1);
    s.setColumnWidth(7, 420);
  }
  return s;
}

function raspuns_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Citire: aplicația cere lista de cântece.
function doGet() {
  const valori = foaie_().getDataRange().getDisplayValues();
  const cap = valori.shift();
  const songs = valori
    .filter(r => r[0])
    .map(r => Object.fromEntries(cap.map((k, i) => [k, r[i] || ""])));
  return raspuns_({ songs });
}

// Scriere: salvare sau ștergere, doar cu codul grupului.
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return raspuns_({ error: "bad_json" }); }
  if (CHEIE && d.key !== CHEIE) return raspuns_({ error: "bad_key" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = foaie_();
    const n = Math.max(s.getLastRow() - 1, 1);
    const ids = s.getRange(2, 1, n, 1).getDisplayValues().map(r => r[0]);

    if (d.action === "save" && d.song && d.song.id) {
      const rand = COLOANE.map(k => String(d.song[k] == null ? "" : d.song[k]));
      const i = ids.indexOf(String(d.song.id));
      if (i >= 0) s.getRange(i + 2, 1, 1, COLOANE.length).setValues([rand]);
      else s.getRange(s.getLastRow() + 1, 1, 1, COLOANE.length).setNumberFormat("@").setValues([rand]);
      return raspuns_({ ok: true });
    }
    if (d.action === "delete" && d.id) {
      const i = ids.indexOf(String(d.id));
      if (i >= 0) s.deleteRow(i + 2);
      return raspuns_({ ok: true });
    }
    return raspuns_({ error: "bad_action" });
  } finally {
    lock.releaseLock();
  }
}
