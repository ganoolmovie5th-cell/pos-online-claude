import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk — POS Online",
  description:
    "Masuk ke akun POS Online untuk membuka kasir, produk, dan laporan penjualan bisnismu.",
  alternates: { canonical: "/login" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
