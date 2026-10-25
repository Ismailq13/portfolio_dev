// src/components/TabelProduk.jsx
// Tabel 10 produk teratas (berdasarkan penjualan atau laba).
// Klik judul kolom untuk mengurutkan; klik lagi untuk membalik arah.

import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { useFilter } from "../context/FilterContext";
import { formatUang, formatAngka } from "../lib/format";
import { urutkan } from "../lib/urutkan";
import { Panel, Kerangka, Kosong } from "./Panel";
import { PilihanTombol } from "./PilihanTombol";
import { PesanError } from "./PesanError";

const DASAR = [
  { nilai: "penjualan", label: "Top penjualan" },
  { nilai: "laba", label: "Top laba" },
];

// Judul kolom yang bisa diklik. Ditulis di luar TabelProduk (bukan di dalamnya),
// karena komponen yang dibuat di dalam komponen lain dibuat ulang setiap render.
function JudulKolom({ label, kolom, urut, onKlik, kanan = false }) {
  const aktif = urut.kolom === kolom;
  let panah = "";
  if (aktif) panah = urut.arah === "naik" ? "▲" : "▼";

  return (
    <th
      className={`px-4 py-2 font-medium ${kanan ? "text-right" : ""}`}
      aria-sort={
        aktif ? (urut.arah === "naik" ? "ascending" : "descending") : "none"
      }
    >
      <button
        type="button"
        onClick={() => onKlik(kolom)}
        className="inline-flex items-center gap-1 hover:text-slate-900"
      >
        {label}
        <span className="w-2 text-[10px]">{panah}</span>
      </button>
    </th>
  );
}

export function TabelProduk() {
  const { filter } = useFilter();
  const [dasar, setDasar] = useState("penjualan");
  // kolom: null = urutan dari server. arah: 'naik' (A-Z, kecil-besar) atau 'turun'
  const [urut, setUrut] = useState({ kolom: null, arah: "turun" });

  const { data, error, loading, muatUlang } = useApi("produk-teratas", {
    ...filter,
    urut: dasar,
    limit: 10,
  });

  function klikKolom(kolom) {
    if (urut.kolom === kolom) {
      // Kolom yang sama diklik lagi: balik arahnya
      setUrut({ kolom, arah: urut.arah === "naik" ? "turun" : "naik" });
    } else {
      // Kolom baru: teks mulai dari A-Z, angka mulai dari yang terbesar
      const teks = kolom === "nama" || kolom === "kategori";
      setUrut({ kolom, arah: teks ? "naik" : "turun" });
    }
  }

  function gantiDasar(nilai) {
    setDasar(nilai);
    setUrut({ kolom: null, arah: "turun" }); // kembali ke urutan server
  }

  let isi;
  if (error) {
    isi = <PesanError pesan={error} onCobaLagi={muatUlang} />;
  } else if (loading && !data) {
    isi = <Kerangka tinggi="h-96" />;
  } else if (data.length === 0) {
    isi = <Kosong />;
  } else {
    const baris = urutkan(data, urut.kolom, urut.arah);
    isi = (
      <div
        className={`overflow-x-auto transition-opacity ${loading ? "opacity-50" : ""}`}
      >
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left text-slate-600">
            <tr>
              <th className="px-4 py-2 font-medium">#</th>
              <JudulKolom
                label="Produk"
                kolom="nama"
                urut={urut}
                onKlik={klikKolom}
              />
              <JudulKolom
                label="Kategori"
                kolom="kategori"
                urut={urut}
                onKlik={klikKolom}
              />
              <JudulKolom
                label="Penjualan"
                kolom="penjualan"
                urut={urut}
                onKlik={klikKolom}
                kanan
              />
              <JudulKolom
                label="Laba"
                kolom="laba"
                urut={urut}
                onKlik={klikKolom}
                kanan
              />
              <JudulKolom
                label="Terjual"
                kolom="jumlah_terjual"
                urut={urut}
                onKlik={klikKolom}
                kanan
              />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {baris.map((produk, i) => (
              <tr key={produk.nama} className="hover:bg-slate-50">
                <td className="px-4 py-2 text-slate-400">{i + 1}</td>
                <td className="max-w-xs truncate px-4 py-2" title={produk.nama}>
                  {produk.nama}
                </td>
                <td className="px-4 py-2 text-slate-500">{produk.kategori}</td>
                <td className="px-4 py-2 text-right tabular-nums">
                  {formatUang(produk.penjualan)}
                </td>
                <td
                  className={`px-4 py-2 text-right tabular-nums ${
                    produk.laba < 0 ? "text-red-600" : "text-emerald-700"
                  }`}
                >
                  {formatUang(produk.laba)}
                </td>
                <td className="px-4 py-2 text-right tabular-nums">
                  {formatAngka(produk.jumlah_terjual)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <Panel
      id="produk"
      judul="10 produk teratas"
      aksi={<PilihanTombol pilihan={DASAR} nilai={dasar} onUbah={gantiDasar} />}
    >
      {isi}
    </Panel>
  );
}
