// src/components/PilihanTombol.jsx
// Deretan tombol, satu yang aktif (seperti tab kecil).
// pilihan = [{ nilai: 'bulan', label: 'Per bulan' }, ...]

export function PilihanTombol({ pilihan, nilai, onUbah }) {
  return (
    <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs">
      {pilihan.map((p) => {
        const aktif = p.nilai === nilai;
        return (
          // aria-pressed memberi tahu pembaca layar tombol mana yang aktif
          <button
            key={p.nilai}
            type="button"
            onClick={() => onUbah(p.nilai)}
            aria-pressed={aktif}
            className={`rounded px-2.5 py-1 font-medium ${
              aktif
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
