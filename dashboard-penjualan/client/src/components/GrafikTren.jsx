// src/components/GrafikTren.jsx
// Grafik garis penjualan dan laba dari waktu ke waktu, dari /api/tren.

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { useApi } from "../hooks/useApi";
import { useFilter } from "../context/FilterContext";
import { formatUang, formatUangRingkas } from "../lib/format";
import { Panel, Kerangka, Kosong } from "./Panel";
import { PilihanTombol } from "./PilihanTombol";
import { PesanError } from "./PesanError";

const SATUAN = [
  { nilai: "bulan", label: "Per bulan" },
  { nilai: "minggu", label: "Per minggu" },
  { nilai: "hari", label: "Per hari" },
];

export function GrafikTren() {
  const { filter } = useFilter();
  const [satuan, setSatuan] = useState("bulan");
  // Filter dan satuan digabung jadi satu objek parameter
  const { data, error, loading, muatUlang } = useApi("tren", {
    ...filter,
    satuan,
  });

  // Tentukan isi panel sesuai keadaan: error, memuat, kosong, atau ada data
  let isi;
  if (error) {
    isi = <PesanError pesan={error} onCobaLagi={muatUlang} />;
  } else if (loading && !data) {
    isi = <Kerangka />;
  } else if (data.length === 0) {
    isi = <Kosong />;
  } else {
    isi = (
      // Grafik lama dibuat pudar selama data baru dimuat
      <div className={`h-72 transition-opacity ${loading ? "opacity-50" : ""}`}>
        {/* ResponsiveContainer: grafik mengikuti lebar kotak pembungkusnya */}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            {/* dataKey = nama field di setiap baris data dari API */}
            <XAxis dataKey="periode" tick={{ fontSize: 12 }} minTickGap={24} />
            <YAxis
              tickFormatter={formatUangRingkas}
              tick={{ fontSize: 12 }}
              width={80}
            />
            <Tooltip formatter={(nilai) => formatUang(nilai)} />
            <Legend />
            {/* dot: titik di setiap data hanya kalau datanya sedikit (24 atau kurang) */}
            <Line
              type="linear"
              dataKey="penjualan"
              name="Penjualan"
              stroke="#2563eb"
              strokeWidth={2}
              dot={data.length <= 24}
            />
            <Line
              type="linear"
              dataKey="laba"
              name="Laba"
              stroke="#059669"
              strokeWidth={2}
              dot={data.length <= 24}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <Panel
      id="tren"
      judul="Tren penjualan dan laba"
      aksi={
        <PilihanTombol pilihan={SATUAN} nilai={satuan} onUbah={setSatuan} />
      }
    >
      {isi}
    </Panel>
  );
}
