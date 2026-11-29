import { statusStok } from "@/lib/barang";

const WARNA = {
    Habis: "bg-red-100 text-red-800",
    Menipis: "bg-amber-100 text-amber-800",
    Tersedia: "bg-emerald-100 text-emerald-800"
}

export default function LabelStok({ stok }) {
    const status = statusStok(stok);
    return (
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${WARNA[status]}`}>
            {status === "Habis" ? "Stok habis" : status === "Menipis" ? `Menipis: ${stok}` : `Stok ${stok}`}
        </span>
    );
}
