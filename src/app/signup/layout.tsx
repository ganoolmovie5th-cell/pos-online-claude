import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar — POS Online",
  description:
    "Buat akun bisnis POS Online gratis dan mulai catat penjualan dari browser, tanpa instal.",
  alternates: { canonical: "/signup" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
