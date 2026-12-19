// Google Apps Script: menerima jawaban kuesioner dan menyimpannya ke Google Sheet.
// Cara pasang ada di README.md

const SHEET_NAME = "Data";

// Urutan kolom di Sheet. Nama harus sama dengan atribut name di index.html.
const HEADERS = [
  "Waktu", "Nama wali", "Nama anak", "Kelas",
  "mbg_meringankan", "mbg_meringankan_ket",
  "mbg_lanjut", "mbg_lanjut_ket",
  "kritik_mbg",
  "shalat_rumah", "belajar_rumah", "mengaji_rumah",
  "btq_membantu", "btq_membantu_ket",
  "kritik_btq",
  "antusias", "cerita_bully", "cerita_bully_ket",
  "tanggapan_guru", "tanggapan_guru_ket",
  "kritik_aman", "kritik_kantin", "kritik_shalat", "kritik_outing",
  "pesan_guru",
];

function doPost(e) {
  const p = e.parameter;
  const sheet = getSheet_();

  const row = HEADERS.map(h => {
    if (h === "Waktu") return p.waktu || new Date().toLocaleString("id-ID");
    if (h === "Nama wali") return p.nama_wali || "";
    if (h === "Nama anak") return p.nama_anak || "";
    if (h === "Kelas") return p.kelas || "";
    return p[h.replace(/ /g, "_")] || "";
  });

  sheet.appendRow(row);
  return ContentService.createTextOutput(JSON.stringify({ result: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Tes dari editor Apps Script (pilih fungsi ini lalu klik Run)
function tesSimpan() {
  doPost({ parameter: { nama_wali: "Tes", kelas: "Kelas 1", mbg_meringankan: "Ya" } });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}
