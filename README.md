# Kuesioner Wali Murid - SD Muhammadiyah 2 Pekajangan

Formulir kuesioner untuk wali murid. Jawaban dikirim ke Google Sheet melalui Google Apps Script.

## File
- `index.html` : halaman formulir (tampil di GitHub Pages)
- `Code.gs` : kode penerima jawaban (ditempel di Google Apps Script)

## Cara pasang

### 1. Buat Google Sheet
1. Buat Google Sheet baru, misalnya "Hasil Kuesioner Wali Murid".
2. Biarkan kosong. Header kolom dibuat otomatis saat jawaban pertama masuk.

### 2. Pasang Apps Script
1. Di Sheet, pilih **Ekstensi > Apps Script**.
2. Hapus isi default, lalu tempel seluruh isi `Code.gs`.
3. Klik **Simpan**.
4. (Opsional) Pilih fungsi `tesSimpan` lalu **Jalankan** untuk mengetes. Berikan izin akses bila diminta. Hapus baris tes di Sheet setelahnya.

### 3. Terbitkan sebagai Web App
1. Klik **Terapkan > Deployment baru**.
2. Jenis: **Aplikasi web**.
3. Jalankan sebagai: **Saya**.
4. Siapa yang memiliki akses: **Siapa saja**.
5. Klik **Terapkan**, lalu salin **URL aplikasi web**.

### 4. Pasang URL di formulir
1. Buka `index.html`, cari `APPS_SCRIPT_URL`.
2. Ganti `GANTI_DENGAN_URL_APPS_SCRIPT` dengan URL tadi (tetap di dalam tanda kutip).
3. Commit perubahan.

### 5. Aktifkan GitHub Pages
1. Buka repository > **Settings > Pages**.
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Setelah beberapa menit, formulir tersedia di alamat `https://<username>.github.io/kuesioner-wali-murid/`.

## Catatan
- Setiap perubahan kode di Apps Script perlu **Terapkan > Kelola deployment > Edit > Versi baru** agar berlaku.
- Jika ingin menambah pertanyaan: tambahkan item di `SECTIONS` (index.html) dan kolom yang sama di `HEADERS` (Code.gs), dengan nama yang sama persis.
- Jawaban tersimpan di Sheet, tab **Data**. Nama wali dan nama anak boleh kosong.
