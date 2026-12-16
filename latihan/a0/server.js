const express = require("express");
const app = express();
app.use(express.json());

app.listen(3000, () => console.log("jalan di :3000"));

let pasien = [
  { id: 1, nama: "Siti", tanggalLahir: "1990-04-12", noHp: "081234567890" },
];
let nextId = 2;

app.get("/pasien", (req, res) => {
  res.json(pasien);
});
app.get("/pasien/:id", (req, res) => {
  const id = Number(req.params.id);
  const p = pasien.find((x) => x.id == id);
  if (!p) {
    return res.status(404).json({ error: "tidak ditemukan" });
  }
  res.json(p);
});

app.post("/pasien", (req, res) => {
  const data = req.body || {};
  if (!data.nama || !data.tanggalLahir || !data.noHp) {
    return res
      .status(400)
      .json({ error: "nama, tanggalLahir, noHp wajib diisi" });
  }
  const baru = {
    id: nextId,
    nama: data.nama,
    tanggalLahir: datatanggalLahir,
    noHp: data.noHp,
  };
  nextId = nextId + 1;
  pasien.push(baru);
  res.status(201).json(baru);
});

app.delete("/pasien/:id", (req, res) => {
  const id = Number(req.params.id);
  const i = pasien.findIndex((x) => x.id === id);
  if (i === -1) {
    return res.status(404).json({ error: "tidak ditemukan" });
  }
  pasien.splice(i, 1);
  res.status(204).end();
});

app.put("/pasien/:id", (req, res) => {
  const p = pasien.find((x) => x.id === Number(req.params.id));
  if (!p) {
    return res.status(404).json({ error: "tidak ditemukan" });
  }
  const data = req.body || {};
  if (!data.nama || !data.tanggalLahir || !data.noHp) {
    return res
      .status(400)
      .json({ error: "nama, tanggalLahir, noHp wajib diisi" });
  }
  p.nama = data.nama;
  p.tanggalLahir = data.tanggalLahir;
  p.noHp = data.noHp;
  res.json(p);
});
