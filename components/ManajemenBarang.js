"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Boxes, PackageX, Pencil, Trash2, TriangleAlert, Wallet } from "lucide-react";
import FormBarang from "./FormBarang";
import KontrolDaftar from "./KontrolDaftar";
import Paginasi from "./Paginasi";
import Tombol from "./Tombol";
import DialogKonfirmasi from "./DialogKonfirmasi";
import KartuStatistik from "./KartuStatistik";
import LabelStok from "./LabelStok";
import TabelData from "./TabelData";
import { ringkasanStok } from "@/lib/barang";
import { formatRupiah } from "@/lib/format";
import { terapkanKueri } from "@/lib/kueri";
import { NAMA_TOKO } from "@/lib/toko";
import { panggilApi } from "@/lib/klien-api";
import { useDebounce } from "@/hooks/useDebounce";

const KUERI_AWAL = { kata: "", kategori: "", urut: "nama-naik", halaman: 1 };
export default function ManajemenBarang({ barangAwal }) {
  const [daftar, setDaftar] = useState(barangAwal); // salinan di browser; sumber kebenaran ada di server
  const [diedit, setDiedit] = useState(null); // barang yang sedang diedit, atau null
  const [akanDihapus, setAkanDihapus] = useState(null);
  const [pesan, setPesan] = useState(null); // { jenis: "sukses" | "galat", teks; }
  const [kueri, setKueri] = useState(KUERI_AWAL);
  const kataTunda = useDebounce(kueri.kata, 300);
  const ringkas = ringkasanStok(daftar); // nilai turunan: dihitung, bukan disimpan di state
  const hasil = terapkanKueri(daftar, { ...kueri, kata: kataTunda });
  // Efek sederhana: judul tab browser mengikuti jumlah barang (menimpa judul dari metadata)
  useEffect(() => {
    document.title = `Barang (${daftar.length}) · ${NAMA_TOKO}`;
  }, [daftar.length]);
  // Mengubah filter selalu kembali ke halaman 1; pindah halaman hanya mengubah halaman
  const ubahKueri = (perubahan) => setKueri((lama) => ({ ...lama, ...perubahan, halaman: 1 }));
  const pindahHalaman = (h) => setKueri((lama) => ({ ...lama, halaman: h }));
  // Simpan ke server lewat Route Handler, lalu perbarui salinan di browser dengan jawaban server
  async function simpan(isian) {
    const { ok, data } = diedit
      ? await panggilApi(`/api/barang/${diedit.id}`, "PUT", isian)
      : await panggilApi("/api/barang", "POST", isian);
    if (!ok) {
      setPesan({ jenis: "galat", teks: data?.pesan ?? "Gagal menyimpan barang." });
      return { ok: false, galat: data?.galat };
    }
    if (diedit) {
      setDaftar((lama) => lama.map((b) => (b.id === data.id ? data : b)));
      setPesan({ jenis: "sukses", teks: `${data.nama} berhasil diperbarui.` });
      setDiedit(null);
    } else {
      setDaftar((lama) => [...lama, data]);
      setPesan({ jenis: "sukses", teks: `${data.nama} berhasil ditambahkan.` });
    }
    return { ok: true };
  }
  async function konfirmasiHapus() {
    const target = akanDihapus;
    setAkanDihapus(null);
    const { ok, data } = await panggilApi(`/api/barang/${target.id}`, "DELETE");
    if (!ok) {
      setPesan({ jenis: "galat", teks: data?.pesan ?? "Gagal menghapus barang." });
      return;
    }
    setDaftar((lama) => lama.filter((b) => b.id !== target.id));
    setPesan({ jenis: "sukses", teks: `${target.nama} dihapus.` });
    if (diedit?.id === target.id) setDiedit(null);
  }
  const kolom = [
    { kunci: "kode", judul: "Kode" },
    {
      kunci: "nama",
      judul: "Nama barang",
      tampil: (b) => (
        <Link
          href={`/barang/${b.id}`}
          className="font-medium text-teal-700
hover:underline"
        >
          {b.nama}
        </Link>
      ),
    },
    { kunci: "kategori", judul: "Kategori" },
    { kunci: "harga", judul: "Harga", rataKanan: true, tampil: (b) => formatRupiah(b.harga) },
    { kunci: "stok", judul: "Stok", tampil: (b) => <LabelStok stok={b.stok} /> },
    {
      kunci: "aksi",
      judul: "Aksi",
      tampil: (b) => (
        <div className="flex gap-1">
          <button
            onClick={() => setDiedit(b)}
            className="rounded p-2 text-teal-700 hover:bg-teal-50"
            aria-label={`Edit ${b.nama}`}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            onClick={() => setAkanDihapus(b)}
            className="rounded p-2 text-red-600 hover:bg-red-50"
            aria-label={`Hapus ${b.nama}`}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KartuStatistik label="Jenis barang" nilai={ringkas.jumlahJenis} ikon={Boxes} />
        <KartuStatistik label="Nilai persediaan" nilai={formatRupiah(ringkas.nilaiPersediaan)} ikon={Wallet} />
        <KartuStatistik
          label="Stok menipis"
          nilai={ringkas.menipis}
          ikon={TriangleAlert}
          peringatan={ringkas.menipis > 0}
        />
        <KartuStatistik label="Stok habis" nilai={ringkas.habis} ikon={PackageX} peringatan={ringkas.habis > 0} />
      </div>
      <FormBarang
        key={diedit?.id ?? "baru"}
        nilaiAwal={diedit}
        daftar={daftar}
        onSimpan={simpan}
        onBatal={() => setDiedit(null)}
      />
      {pesan && (
        <p
          role={pesan.jenis === "galat" ? "alert" : "status"}
          className={`rounded-lg px-4 py-2 ${pesan.jenis === "galat" ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-800"}`}
        >
          {pesan.teks}
        </p>
      )}
      <KontrolDaftar kueri={kueri} onUbah={ubahKueri} />

      <p className="text-sm text-slate-600" aria-live="polite">
        {hasil.total === daftar.length ? `${hasil.total} barang` : `${hasil.total} dari ${daftar.length} barang cocok`}
      </p>
      <TabelData
        kolom={kolom}
        data={hasil.data}
        pesanKosong={
          daftar.length === 0
            ? "Belum ada barang. Tambahkan lewat form di atas."
            : "Tidak ada barang yang cocok dengan pencarian."
        }
      />
      <Paginasi halaman={hasil.halaman} totalHalaman={hasil.totalHalaman} onPindah={pindahHalaman} />
      {akanDihapus && (
        <DialogKonfirmasi
          judul="Hapus barang?"
          pesan={`${akanDihapus.nama} (${akanDihapus.kode}) akan dihapus dari
daftar.`}
          onYa={konfirmasiHapus}
          onBatal={() => setAkanDihapus(null)}
        />
      )}
    </div>
  );
}
