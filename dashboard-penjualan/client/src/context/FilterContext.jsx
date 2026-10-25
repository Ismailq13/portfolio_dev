// menyimpan filter yg dipakai bersama oleh semua bagian dashboard
// dan menyalinnya ke url supaya link bisa dibagikan

import { createContext, useContext, useEffect, useState } from "react";

// filter kosong = tampilkan semua data
const KOSONG = { dari: "", sampai: "", wilayah: "", kategori: "" };

const FilterContext = createContext(null);

// membaca filter awal dari url, misalnya ? wilayah=West&dari2017-01-01
function bacaDariUrl() {
  const q = new URLSearchParams(window.location.search);
  return {
    dari: q.get("dari") ?? "",
    sampai: q.get("sampai") ?? "",
    wilayah: q.get("wilayah") ?? "",
    kategori: q.get("kategori") ?? "",
  };
}

export function FilterProvider({ children }) {
  // bacaDariUrl ditulis tanpa () -> React hanya menjalankannya sekali di awal
  const [filter, setFilter] = useState(bacaDariUrl);

  // setiap filter berubah, tulis ke url tanpa memuat ulang halaman
  useEffect(() => {
    const isi = Object.entries(filter).filter(([, nilai]) => nilai !== "");
    const qs = new URLSearchParams(isi).toString();
    const { pathname, hash } = window.location;
    window.history.replaceState(
      null,
      "",
      `${pathname}${qs ? `?${qs}` : ""}${hash}`,
    );
  }, [filter]);
  // mengubah satu bagian filter, bagian lain tetap
  const ubahFilter = (nama, nilai) =>
    setFilter((lama) => ({ ...lama, [nama]: nilai }));
  const resetFilter = () => setFilter(KOSONG);
  const adaFilter = Object.values(filter).some((nilai) => nilai !== "");

  return (
    <FilterContext.Provider
      value={{ filter, ubahFilter, resetFilter, adaFilter }}
    >
      {children}
    </FilterContext.Provider>
  );
}

// hook untuk mengambil filter dari komponen mana pun di dalam <FilterProvider></FilterProvider>
// eslint-disable-next-line react-refresh/only-export-components

export function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilter harus dipakai di dalam <FilterProvide>");
  return ctx;
}
