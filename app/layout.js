import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NAMA_TOKO } from "@/lib/toko";
// Next.js mengunduh dan mengoptimalkan Inter saat build.
const inter = Inter({
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  // %s diganti judul dari setiap halaman, misalnya "Kasir · Toko Maju Jaya"
  title: { template: `%s · ${NAMA_TOKO}`, default: `Inventaris ${NAMA_TOKO}` },
  description: "Aplikasi inventaris dan kasir toko",
  openGraph: { siteName: NAMA_TOKO, locale: "id_ID", type: "website" },
};
// Root layout: membungkus SEMUA halaman. Navbar dan Footer cukup ditulis sekali di sini.
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable}>
      <body
        className="flex min-h-screen flex-col bg-slate-50 text-slate-900
antialiased"
      >
        <Navbar namaToko={NAMA_TOKO} />

        <main
          className="mx-auto w-full max-w-6xl flex-1 px-6 py-
8"
        >
          {children}
        </main>

        <Footer namaToko={NAMA_TOKO} />
      </body>
    </html>
  );
}
