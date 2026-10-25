// src/components/BarFilter.jsx
// Baris filter: tanggal, wilayah, kategori, dan tombol reset.
// sticky = tetap menempel di atas layar saat halaman digulir.

import { useApi } from "../hooks/useApi";
import { useFilter } from "../context/FilterContext";

const kelasInput =
  "mt-1 w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900";

export function BarFilter() {
  const { filter, ubahFilter, resetFilter, adaFilter } = useFilter();
  // Daftar pilihan dropdown dan batas tanggal, dari backend
  const { data: opsi } = useApi("opsi-filter");

  return (
    <div className="sticky top-2 z-10 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur md:grid-cols-5 md:items-end">
      <label className="text-xs font-medium text-slate-600">
        Dari tanggal
        {/* min/max membatasi kalender: "dari" tidak bisa melewati "sampai" */}
        <input
          type="date"
          value={filter.dari}
          min={opsi?.tanggal.paling_awal}
          max={filter.sampai || opsi?.tanggal.paling_akhir}
          onChange={(e) => ubahFilter("dari", e.target.value)}
          className={kelasInput}
        />
      </label>

      <label className="text-xs font-medium text-slate-600">
        Sampai tanggal
        <input
          type="date"
          value={filter.sampai}
          min={filter.dari || opsi?.tanggal.paling_awal}
          max={opsi?.tanggal.paling_akhir}
          onChange={(e) => ubahFilter("sampai", e.target.value)}
          className={kelasInput}
        />
      </label>

      <label className="text-xs font-medium text-slate-600">
        Wilayah
        <select
          value={filter.wilayah}
          onChange={(e) => ubahFilter("wilayah", e.target.value)}
          className={kelasInput}
        >
          <option value="">Semua wilayah</option>
          {opsi?.wilayah.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </label>

      <label className="text-xs font-medium text-slate-600">
        Kategori
        <select
          value={filter.kategori}
          onChange={(e) => ubahFilter("kategori", e.target.value)}
          className={kelasInput}
        >
          <option value="">Semua kategori</option>
          {opsi?.kategori.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        onClick={resetFilter}
        disabled={!adaFilter}
        className="col-span-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 md:col-span-1"
      >
        Reset filter
      </button>
    </div>
  );
}
