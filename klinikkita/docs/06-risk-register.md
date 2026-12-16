# Risk Register KlinikKita

Ditinjau setiap akhir sprint. Skala peluang: rendah/sedang/tinggi.
Skala dampak: tidak berarti/bisa ditoleransi/serius/katastrofik (Sommerville 22.1).

| ID  | Risiko                                              | Jenis  | Peluang | Dampak           | Strategi                                                           | Pemicu yang dipantau                                 |
| --- | --------------------------------------------------- | ------ | ------- | ---------------- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| R01 | Waktu belajar terbatas karena kerja 08.00–16.00     | Proyek | Tinggi  | Serius           | Minimalkan: sprint 1 minggu dengan target kecil                    | Sprint gagal 2 kali berturut-turut                   |
| R02 | Kebutuhan klinik ternyata berbeda dari dugaan       | Produk | Sedang  | Serius           | Hindari: wawancara klinik nyata di Fase 1                          | Jawaban wawancara bertentangan dengan backlog        |
| R03 | Lingkup melebar (terlalu banyak fitur)              | Proyek | Tinggi  | Serius           | Hindari: bagian "Bukan tujuan" di kartu produk                     | Story baru masuk tanpa membuang yang lain            |
| R04 | Data pasien bocor                                   | Produk | Rendah  | Katastrofik      | Hindari: hak akses minimum, data palsu saat pengembangan           | Ada rahasia ter-commit atau endpoint tanpa cek peran |
| R05 | Salah dosis karena bug di modul resep               | Produk | Rendah  | Katastrofik      | Minimalkan: analisis bahaya dan tes wajib sebelum rilis            | Modul resep belum punya tes                          |
| R06 | Batas paket gratis Neon/Render berubah              | Bisnis | Sedang  | Bisa ditoleransi | Darurat: cadangan database rutin, kode tidak terikat satu penyedia | Pengumuman perubahan harga                           |
| R07 | Klinik tidak bisa memakai sistem saat internet mati | Produk | Sedang  | Serius           | Darurat: prosedur kartu kertas; mode offline dipertimbangkan nanti | Keluhan klinik soal koneksi                          |
