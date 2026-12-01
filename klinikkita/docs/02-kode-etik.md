# Kode Etik Proyek KlinikKita

## Prinsip diadaptasi dari kode etik ACM/IEEE

1. Publik: keselamatan dan privasi pasien di atas kemudahan fitur
2. Klien: jujur soal batas sistem. Tidak menjanjikan fitur yang belum teruji
3. Produk: tidak merilis fitur yang belum dites, teruatama modul resep
4. Penilaian: menolak permintaan yang melanggar privasi, meski dari klien
5. Self: bertanggung jawab atas bug yang saya buat

## Aturan data sejak hari pertama

- Tidak pernah memakai data pasien asli saat pengembangan. Semua data contoh adalah data palsu
- Prinsip hak akses minimum: setiap peran hanya melihat data yang ia butuhkan
  - Resepsionis: identitas dan jadwal, bukan diagnosis
  - Dokter: rekam medis pasiennya
  - Manajer: laporan anonim
- Rahasia (password database, kunci API) hanya di file .env, tidak pernah masuk Git
- Setiap akses ke rekam medis dicatat (audit log)
- Data kesehatan = data pribadi spesifik (UU PDP No. 27/2022)

## Dasar hukum dan rujukan

- Sommerville
- Martin
- UU
