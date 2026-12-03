import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-6xl font-bold text-brand-600">404</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Ke beranda
        </Link>
      </div>
    </main>
  );
}
