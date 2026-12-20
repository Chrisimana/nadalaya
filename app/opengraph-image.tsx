import { ImageResponse } from "next/og";
import { ALT_GAMBAR_OG, UKURAN_GAMBAR_OG } from "@/lib/metadata";

export const alt = ALT_GAMBAR_OG;
export const size = UKURAN_GAMBAR_OG;
export const contentType = "image/png";

const NADA_900 = "#1b1942";
const NADA_700 = "#2e2a6b";
const KUNINGAN = "#e8b44c";
const KREM = "#faf8f3";
const REDUP = "#5b6075";

export default function GambarOpenGraph() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: KREM,
          borderBottom: `16px solid ${KUNINGAN}`,
        }}
      >
        <svg width="280" height="280" viewBox="0 0 120 120">
          <path
            d="M 16.87 76.00 L 25.87 76.00 L 31.25 64.67 L 40.25 64.67 L 45.62 53.33 L 54.62 53.33 L 60.00 42.00"
            stroke={NADA_700}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 103.13 76.00 L 94.13 76.00 L 88.75 64.67 L 79.75 64.67 L 74.38 53.33 L 65.38 53.33 L 60.00 42.00"
            stroke={KUNINGAN}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="50" fill="none" stroke={NADA_700} strokeWidth="6" />
          <circle cx="60" cy="73" r="7" fill={KUNINGAN} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 104, fontWeight: 700, color: NADA_900, letterSpacing: -2 }}>Nadalaya</div>
          <div style={{ fontSize: 40, color: REDUP, maxWidth: 640, lineHeight: 1.3 }}>
            Latihan solfeggio dengan penilaian nada otomatis
          </div>
        </div>
      </div>
    ),
    size,
  );
}
