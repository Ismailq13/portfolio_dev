# Kartu Produk KlinikKita

## Jenis software

Produk generik: satu aplikasi untuk banyak klinik kecil (umum, gigi, kesehatan jiwa).
Alasan: target awal klinik independen yang tidak sanggup membayar sistem pesanan.
Konsekuensi: fitur ditentukan oleh kami, jadi riset kebutuhan klinik (Fase 1) wajib.

## Masalah yang diselesaikan

- Jadwal janji temu masih di buku tulis atau WhatsApp, sering bentrok.
- Riwayat pasien sulit dicari saat pasien kembali.
- Resep ditulis tangan, risiko salah baca dan salah dosis.

## Atribut kualitas (Sommerville 1.1)

| Atribut                  | Artinya untuk KlinikKita                                                      |
| ------------------------ | ----------------------------------------------------------------------------- |
| Acceptability            | Resepsionis bisa mendaftarkan pasien dalam < 2 menit tanpa pelatihan panjang  |
| Dependability & security | Data pasien hanya bisa dibuka staf yang berhak; tidak hilang saat server mati |
| Efficiency               | Tetap lancar di laptop klinik spesifikasi rendah dan internet lambat          |
| Maintainability          | Fitur baru (mis. modul gigi) bisa ditambah tanpa merombak yang lama           |

## Bukan tujuan (untuk sekarang)

- Tidak menangani pembayaran asuransi atau cicilan.
- Bukan rekam medis lengkap rumah sakit.
