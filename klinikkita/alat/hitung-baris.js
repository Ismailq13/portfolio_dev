const fs = require("fs");
const nama = process.argv[2];
const isi = fs.readFileSync(nama, "utf8");
const baris = isi.split("\n");
console.log(nama + ": " + baris.length + " baris");
