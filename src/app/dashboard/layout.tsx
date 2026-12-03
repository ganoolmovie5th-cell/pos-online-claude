import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import { requireBusiness } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard — POS Online",
  description: "Dashboard POS Online: kasir, produk, stok, dan laporan penjualan bisnismu.",
  alternates: { canonical: null },
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { business, role } = await requireBusiness();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar businessName={business.name} role={role} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
