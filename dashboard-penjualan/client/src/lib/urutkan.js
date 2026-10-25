// src/lib/urutkan.js
// Mengurutkan daftar objek berdasarkan satu kolom, tanpa mengubah daftar aslinya.
// urutkan(produk, 'laba', 'turun') -> laba terbesar di atas

export function urutkan(daftar, kolom, arah) {
  if (!kolom) return daftar; // belum ada kolom dipilih: pakai urutan dari server

  const kali = arah === "naik" ? 1 : -1;

  // [...daftar] membuat salinan, karena .sort() mengubah array yang diurutkan
  return [...daftar].sort((a, b) => {
    const x = a[kolom];
    const y = b[kolom];
    // Teks dibandingkan sesuai abjad, angka dibandingkan dengan dikurangi
    const hasil = typeof x === "string" ? x.localeCompare(y, "id") : x - y;
    return hasil * kali;
  });
}
