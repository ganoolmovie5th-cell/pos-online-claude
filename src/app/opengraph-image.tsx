import { ImageResponse } from "next/og";

export const alt = "POS Online — Kasir untuk semua jenis usaha";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 6, color: "#e0e7ff" }}>POS ONLINE</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>
          Kasir untuk semua jenis usaha
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#e0e7ff" }}>
          Kelola produk, catat penjualan, pantau omzet
        </div>
      </div>
    ),
    size
  );
}
