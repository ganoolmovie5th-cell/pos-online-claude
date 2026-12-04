import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — POS Online",
  description:
    "Kebijakan privasi POS Online: data akun dan transaksi di Supabase, cookie analitik (Google Tag Manager, Google Analytics, Vercel Analytics), dan cara menghubungi kami.",
  alternates: { canonical: "/privasi" },
};

const h2 = "text-lg font-semibold text-slate-900 dark:text-white";

export default function PrivasiPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="text-sm font-medium text-brand-600 hover:text-brand-700">← Beranda</Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">Kebijakan Privasi</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Terakhir diperbarui: 3 Desember 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed text-slate-600 dark:text-slate-300">
        <section>
          <h2 className={h2}>Data yang kami kumpulkan</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Data akun: nama, nama bisnis, alamat email, dan kata sandi (disimpan terenkripsi oleh Supabase Auth).</li>
            <li>Data bisnis yang kamu masukkan: produk, stok, pelanggan, voucher, biaya, dan transaksi penjualan.</li>
          </ul>
          <p className="mt-2">
            Semua data ini disimpan di database Supabase dan hanya bisa diakses oleh anggota bisnis yang sama serta admin layanan.
            Kami tidak menjual data ke pihak lain.
          </p>
        </section>
        <section>
          <h2 className={h2}>Penyimpanan di perangkat</h2>
          <p className="mt-2">
            Aplikasi menyimpan tema, bahasa, dan antrean transaksi offline di browser (localStorage). Transaksi dalam antrean
            dikirim ke server saat koneksi kembali.
          </p>
        </section>
        <section>
          <h2 className={h2}>Cookie dan analitik</h2>
          <p className="mt-2">Kami memakai layanan pihak ketiga berikut:</p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Cookie sesi Supabase agar kamu tetap masuk.</li>
            <li>Google Tag Manager dan Google Analytics: mencatat halaman yang dibuka, jenis perangkat, dan perkiraan lokasi.</li>
            <li>Vercel Analytics: statistik kunjungan dan performa halaman.</li>
            <li>Resend: dipakai untuk mengirim laporan harian lewat email. Alamat email dan ringkasan penjualan bisnis kamu diteruskan ke layanan ini saat laporan dikirim.</li>
          </ul>
          <p className="mt-2">Cookie analitik bisa kamu tolak atau hapus lewat pengaturan browser.</p>
        </section>
        <section>
          <h2 className={h2}>Kontak</h2>
          <p className="mt-2">
            Untuk pertanyaan privasi atau permintaan penghapusan data, kirim email ke{" "}
            <a href="mailto:ganoolmovie5th@gmail.com" className="text-brand-600 hover:text-brand-700">ganoolmovie5th@gmail.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
