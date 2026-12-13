# Model Proses KlinikKita

## Keputusan

Pengembangan inkremental dengan Scrum, ditambah bagian plan-driven untuk modul resep.

## Alternatif

| Model                   | Cocok Bila                                      | Untuk KlinikKita                                        |
| ----------------------- | ----------------------------------------------- | ------------------------------------------------------- |
| Waterfall               | Kebutuhan stabil, sistem besar, safety-critical | Ditolak untuk keseluruhan: kebutuhan klinik belum jelas |
| Inkeremental            | Kebutuhan berubah                               | Dipilih                                                 |
| Integrasi & konfigurasi | Banyak komponen siap pakai                      | Dipakai sebagaian (library auth, UI)                    |

## Pengecualian plan-driven

Modul resep (peringatan dosis) dianalisis bahayanya dulu sebelum coding, karena salah dosis bisa membahayakan pasien

## Cara menghadapi perubahan

- Prototipe: sketsa layar di kertas/Figma sebelum membangun form
- Inkremental: setiap sprint menghasilkan fitur kecil yg bisa dicoba

## Trade-off

Inkremental membuat dokumentasi cenderung tertinggal dari kode. Mitigasi: setiap keputusan penting dicatat di folder docs/
