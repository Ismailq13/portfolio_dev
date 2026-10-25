// src/components/Panel.jsx
// Kotak putih berjudul untuk membungkus grafik dan tabel,
// ditambah tampilan "memuat" dan "kosong" yang dipakai bersama.

export function Panel({ id, judul, aksi, children }) {
  return (
    <section
      id={id}
      className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">{judul}</h2>
        {/* aksi = tombol pilihan di kanan judul (opsional) */}
        {aksi}
      </div>
      {children}
    </section>
  );
}

// Kotak abu-abu berkedip selama data pertama kali dimuat
export function Kerangka({ tinggi = "h-72" }) {
  return <div className={`${tinggi} animate-pulse rounded bg-slate-100`} />;
}

// Ditampilkan kalau filter tidak cocok dengan data apa pun
export function Kosong() {
  return (
    <p className="py-12 text-center text-sm text-slate-500">
      Tidak ada penjualan untuk filter ini. Coba longgarkan filternya.
    </p>
  );
}
