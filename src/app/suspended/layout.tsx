import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Akun ditangguhkan — POS Online",
  description:
    "Akun bisnis ini sedang ditangguhkan. Kembali ke halaman masuk atau hubungi pemilik layanan.",
  alternates: { canonical: "/suspended" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
