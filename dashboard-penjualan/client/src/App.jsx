// src/App.jsx
// Halaman utama. FilterProvider membungkus semuanya, supaya setiap bagian
// bisa membaca filter yang sama.

import { FilterProvider, useFilter } from "./context/FilterContext";
import { teksFilter } from "./lib/format";
import { Layout } from "./components/Layout";
import { BarFilter } from "./components/BarFilter";
import { BarisKpi } from "./components/BarisKpi";
import { GrafikTren } from "./components/GrafikTren";
import { GrafikKelompok } from "./components/GrafikKelompok";
import { TabelProduk } from "./components/TabelProduk";

// Subjudul yang menjelaskan filter aktif, misalnya "Sejak 1 Jan 2017 · wilayah West"
function Subjudul() {
  const { filter } = useFilter();
  return <p className="text-sm text-slate-500">{teksFilter(filter)}</p>;
}

export default function App() {
  return (
    <FilterProvider>
      <Layout>
        <section id="ringkasan" className="space-y-4">
          <div>
            <h1 className="text-2xl font-semibold">Ringkasan penjualan</h1>
            <Subjudul />
          </div>
          <BarFilter />
          <BarisKpi />
        </section>

        <GrafikTren />
        <GrafikKelompok />
        <TabelProduk />
      </Layout>
    </FilterProvider>
  );
}
