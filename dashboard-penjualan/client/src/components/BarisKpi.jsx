// src/components/BarisKpi.jsx
// Mengambil /api/ringkasan SESUAI FILTER lalu menampilkan 5 kartu KPI.

import { useApi } from "../hooks/useApi";
import { useFilter } from "../context/FilterContext";
import { formatUangRingkas, formatAngka, formatPersen } from "../lib/format";
import { KartuKpi } from "./KartuKpi";
import { PesanError } from "./PesanError";

export function BarisKpi() {
  const { filter } = useFilter(); // baru: ambil filter yang sedang aktif
  const { data, error, loading, muatUlang } = useApi("ringkasan", filter); // baru: kirim filter

  if (error) return <PesanError pesan={error} onCobaLagi={muatUlang} />;

  // Saat pertama memuat, data masih null, jadi data?.total_laba bernilai undefined.
  // Fungsi ini mengembalikan teks kosong dalam kasus itu, bukan error.
  const tampilkan = (fungsiFormat, nilai) =>
    nilai === undefined ? "" : fungsiFormat(nilai);
  const pertamaKali = loading && !data;

  return (
    // baru: kartu dibuat pudar selama angka untuk filter baru sedang dimuat
    <div
      className={`grid grid-cols-2 gap-4 transition-opacity lg:grid-cols-5 ${loading ? "opacity-50" : ""}`}
    >
      <KartuKpi
        label="Total penjualan"
        nilai={tampilkan(formatUangRingkas, data?.total_penjualan)}
        loading={pertamaKali}
      />
      <KartuKpi
        label="Total laba"
        nilai={tampilkan(formatUangRingkas, data?.total_laba)}
        loading={pertamaKali}
      />
      <KartuKpi
        label="Margin laba"
        nilai={tampilkan(formatPersen, data?.margin_laba_persen)}
        keterangan="laba ÷ penjualan"
        loading={pertamaKali}
      />
      <KartuKpi
        label="Jumlah pesanan"
        nilai={tampilkan(formatAngka, data?.jumlah_pesanan)}
        loading={pertamaKali}
      />
      <KartuKpi
        label="Jumlah pelanggan"
        nilai={tampilkan(formatAngka, data?.jumlah_pelanggan)}
        loading={pertamaKali}
      />
    </div>
  );
}
