import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TahunSaatIni from "@/components/TahunSaatIni";
import { NAMA_TOKO } from "@/lib/toko";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: { template: `%s · ${NAMA_TOKO}`, default: `Inventaris ${NAMA_TOKO}` },
  description: "Aplikasi inventaris dan kasir toko",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Navbar namaToko={NAMA_TOKO} />
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
        <Footer namaToko={NAMA_TOKO} tahun={<TahunSaatIni />} />
      </body>
    </html>
  );
}
