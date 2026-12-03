import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — POS Online",
  description: "Panel admin POS Online untuk mengelola bisnis terdaftar.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
