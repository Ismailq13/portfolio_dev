// src/components/GrafikKelompok.jsx
// Grafik batang mendatar: penjualan atau laba per kategori/sub-kategori/wilayah/segmen.

import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { useApi } from "../hooks/useApi";
import { useFilter } from "../context/FilterContext";
import { formatUang, formatUangRingkas } from "../lib/format";
import { Panel, Kerangka, Kosong } from "./Panel";
import { PilihanTombol } from "./PilihanTombol";
import { PesanError } from "./PesanError";

const KELOMPOK = [
  { nilai: "kategori", label: "Kategori" },
  { nilai: "subkategori", label: "Sub-kategori" },
  { nilai: "wilayah", label: "Wilayah" },
  { nilai: "segmen", label: "Segmen" },
];

const UKURAN = [
  { nilai: "penjualan", label: "Penjualan" },
  { nilai: "laba", label: "Laba" },
];

// Warna batang: merah kalau negatif (rugi)
function warnaBatang(nilai, ukuran) {
  if (nilai < 0) return "#dc2626";
  return ukuran === "laba" ? "#059669" : "#2563eb";
}

export function GrafikKelompok() {
  const { filter } = useFilter();
  const [kelompok, setKelompok] = useState("kategori");
  const [ukuran, setUkuran] = useState("penjualan");
  const { data, error, loading, muatUlang } = useApi("per-kelompok", {
    ...filter,
    kelompok,
  });

  // Backend mengurutkan berdasarkan penjualan. Kalau yang dipilih laba, urutkan ulang di sini.
  const baris = data ? [...data].sort((a, b) => b[ukuran] - a[ukuran]) : [];

  let isi;
  if (error) {
    isi = <PesanError pesan={error} onCobaLagi={muatUlang} />;
  } else if (loading && !data) {
    isi = <Kerangka />;
  } else if (baris.length === 0) {
    isi = <Kosong />;
  } else {
    isi = (
      // Tinggi grafik menyesuaikan jumlah batang: 36px per batang + ruang sumbu
      <div
        className={`transition-opacity ${loading ? "opacity-50" : ""}`}
        style={{ height: baris.length * 36 + 48 }}
      >
        <ResponsiveContainer width="100%" height="100%">
          {/* layout="vertical" = batang mendatar, nama kelompok di sumbu kiri */}
          <BarChart
            data={baris}
            layout="vertical"
            margin={{ top: 0, right: 16, bottom: 0, left: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              tickFormatter={formatUangRingkas}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="nama"
              width={120}
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              formatter={(nilai) => formatUang(nilai)}
              cursor={{ fill: "#f1f5f9" }}
            />
            {/* Garis di angka 0, supaya batang negatif jelas terlihat ke kiri */}
            <ReferenceLine x={0} stroke="#94a3b8" />
            <Bar
              dataKey={ukuran}
              name={ukuran === "laba" ? "Laba" : "Penjualan"}
            >
              {/* Cell = mengatur warna tiap batang satu per satu */}
              {baris.map((b) => (
                <Cell key={b.nama} fill={warnaBatang(b[ukuran], ukuran)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <Panel
      id="kelompok"
      judul="Per kelompok"
      aksi={
        <div className="flex flex-wrap gap-2">
          <PilihanTombol
            pilihan={KELOMPOK}
            nilai={kelompok}
            onUbah={setKelompok}
          />
          <PilihanTombol pilihan={UKURAN} nilai={ukuran} onUbah={setUkuran} />
        </div>
      }
    >
      {isi}
    </Panel>
  );
}
