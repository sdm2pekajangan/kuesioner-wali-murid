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

// ===== PEMBACAAN DATA UNTUK DASHBOARD =====
// Mengembalikan data dalam bentuk JSON tanpa nama anak dan nama wali.
// Ganti GANTI_KUNCI_RAHASIA dengan kata sandi pilihan Bapak/Ibu,
// dan gunakan kata sandi yang sama di dashboard (konstanta DATA_KEY).
const READ_KEY = "GANTI_KUNCI_RAHASIA";
const HIDDEN_COLUMNS = ["Nama wali", "Nama anak"];

function doGet(e) {
  const out = ContentService.createTextOutput();
  out.setMimeType(ContentService.MimeType.JSON);
  if (!e || !e.parameter || e.parameter.key !== READ_KEY) {
    out.setContent(JSON.stringify({ error: "forbidden" }));
    return out;
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) {
    out.setContent("[]");
    return out;
  }
  const values = sheet.getDataRange().getValues();
  const header = values[0].map(String);
  const rows = values.slice(1).map(r => {
    const o = {};
    header.forEach((h, i) => {
      if (!HIDDEN_COLUMNS.includes(h)) o[h] = String(r[i] === undefined ? "" : r[i]);
    });
    return o;
  });
  out.setContent(JSON.stringify(rows));
  return out;
}
