"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { masuk } from "@/app/admin/aksi";
import TombolKirim from "./TombolKirim";

export default function FormMasuk() {
  const dari = useSearchParams().get("dari") ?? "/admin";
  const [keadaan, aksi] = useActionState(masuk, { pesan: "", galat: {}, nama: "" });
  const [lihatSandi, setLihatSandi] = useState(false);
  return (
    <form
      action={aksi}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <input type="hidden" name="dari" value={dari} />
      {keadaan.pesan && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-red-800">
          {keadaan.pesan}
        </p>
      )}
      <div className="flex flex-col gap-1">
        <label htmlFor="nama" className="text-sm font-medium">
          Nama pengguna
        </label>
        <input
          id="nama"
          name="nama"
          autoComplete="username"
          defaultValue={keadaan.nama}
          aria-invalid={Boolean(keadaan.galat.nama)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        {keadaan.galat.nama && (
          <p className="text-sm text-red-700"
          >
            {keadaan.galat.nama}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="sandi" className="text-sm font-medium">
          Kata sandi
        </label>
        <div className="flex gap-2">
          <input
            id="sandi"
            name="sandi"
            type={lihatSandi ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={Boolean(keadaan.galat.sandi)}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2"
          />
          <button
            type="button"
            onClick={() => setLihatSandi((terlihat) => !terlihat)}
            aria-pressed={lihatSandi}
            aria-label={lihatSandi ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
            className="rounded-lg border border-slate-300 px-3 text-slate-600 hover:bg-slate-50"
          >
            {lihatSandi ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </div>
        {keadaan.galat.sandi && <p className="text-sm text-red-700">{keadaan.galat.sandi}</p>}
      </div>
      <TombolKirim teksProses="Memeriksa...">Masuk</TombolKirim>
    </form>
  );
}
