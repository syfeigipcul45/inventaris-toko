import { BATAS_MENIPIS } from "./data-barang";
/** "habis | menipis | tersedia" */
export function statusStok(stok, batas = BATAS_MENIPIS) {
  if (stok === 0) return "Habis";
  if (stok < batas) return "Menipis";
  return "Tersedia";
}

// Mengelompokkan daftar barang berdasarkan kategori
export const kelompokkanKategori = (daftar) =>
  daftar.reduce((hasil, b) => {
    hasil[b.kategori] = [...(hasil[b.kategori] ?? []), b];
    return hasil;
  }, {});

export function ringkasanStok(daftar) {
  return {
    jumlahJenis: daftar.length,
    totalUnit: daftar.reduce((t, b) => t + b.stok, 0),
    nilaiPersediaan: daftar.reduce((t, b) => t + b.harga * b.stok, 0),
    habis: daftar.filter((b) => statusStok(b.stok) === "Habis").length,
    menipis: daftar.filter((b) => statusStok(b.stok) === "Menipis").length,
  };
}

/** Ubah data form (string) menjadi objek barang dengan tipe yang benar. */
export const rapikanBarang = (data) => ({
  kode: data.kode.trim(),
  nama: data.nama.trim(),
  kategori: data.kategori,
  harga: Number(data.harga),
  stok: Number(data.stok),
  satuan: data.satuan.trim(),
});

export function tambahBarang(daftar, data) {
  const idBaru = daftar.length === 0 ? 1 : Math.max(...daftar.map((b) => b.id)) + 1;
  return [...daftar, { id: idBaru, ...rapikanBarang(data) }];
}

/** Ganti data barang dengan id tertentu. Mengembalikan array baru. */
export const ubahBarang = (daftar, id, data) => daftar.map((b) => (b.id === id ? { ...b, ...rapikanBarang(data) } : b));
/** Hapus barang dengan id tertentu. Mengembalikan array baru. */
export const hapusBarang = (daftar, id) => daftar.filter((b) => b.id !== id);

export function cariBarang(daftar, id) {
  const angka = Number(id);
  if (!Number.isInteger(angka)) return undefined;
  return daftar.find((b) => b.id === angka);
}
/**
* Barang lain di kategori yang sama, diurutkan menurut nama.
* @param {import("./data-barang.js").Barang[]} daftar Daftar barang
* @param {import("./data-barang.js").Barang} barang Barang acuan (tidak ikut
dalam hasil)
* @returns {import("./data-barang.js").Barang[]} Array baru
*/
export function barangSekategori(daftar, barang) {
  return daftar
    .filter((b) => b.kategori === barang.kategori && b.id !== barang.id)
    .sort((a, b) => a.nama.localeCompare(b.nama, "id"));
}
