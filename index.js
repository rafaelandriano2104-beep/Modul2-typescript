"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nama = "Budi";
let umur = 17;
let aktif = true;
console.log(nama, umur, aktif);
function login(username, password) {
    return username === "admin" && password === "admin";
}
console.log(login("admin", "admin"));
const user = {
    id: 1,
    nama: "Sinta",
    role: "admin"
};
console.log(user);
const buku1 = {
    id: 1,
    judul: "Belajar Backend"
};
console.log(buku1);
let siswa1 = {
    id: 1,
    nama: "Budi",
    kelas: "XI RPL"
};
console.log(siswa1);
//tugas 2
function hitungUmur(tahunLahir) {
    let tahunSekarang = 2026;
    return tahunSekarang - tahunLahir;
}
console.log(hitungUmur(2008));
//# sourceMappingURL=index.js.map