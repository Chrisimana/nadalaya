import type { Metadata } from "next";

export const JUDUL_SITUS = "Nadalaya – Latihan Solfeggio dengan Penilaian Nada Otomatis";
export const DESKRIPSI_SITUS =
  "Website latihan vokal solfeggio untuk persiapan tes keterampilan musik. Dengarkan acuan, rekam nyanyian, dan dapatkan skor akurasi nada.";

export const ALT_GAMBAR_OG = "Nadalaya – Latihan solfeggio dengan penilaian nada otomatis";
export const UKURAN_GAMBAR_OG = { width: 1200, height: 630 };
/** Dibuat oleh app/opengraph-image.tsx; dicantumkan ulang karena openGraph halaman menghapus gambar warisan. */
const GAMBAR_OG = { url: "/opengraph-image", type: "image/png", alt: ALT_GAMBAR_OG, ...UKURAN_GAMBAR_OG };

const DASAR_OPEN_GRAPH = { siteName: "Nadalaya", locale: "id_ID", type: "website" } as const;

/** Metadata dasar untuk app/layout.tsx; dipakai halaman yang tidak mengatur metadata sendiri. */
export const METADATA_SITUS: Metadata = {
  title: { default: JUDUL_SITUS, template: "%s · Nadalaya" },
  description: DESKRIPSI_SITUS,
  openGraph: { ...DASAR_OPEN_GRAPH, title: JUDUL_SITUS, description: DESKRIPSI_SITUS },
  twitter: { card: "summary_large_image", title: JUDUL_SITUS, description: DESKRIPSI_SITUS },
};

/**
 * Metadata halaman publik. openGraph halaman menggantikan milik layout seluruhnya,
 * jadi siteName, locale, type, dan gambar diulang di sini. Tanpa judul berarti beranda.
 */
export function metadataPublik({ judul, deskripsi, jalur }: { judul?: string; deskripsi: string; jalur: string }): Metadata {
  const judulLengkap = judul ? `${judul} · Nadalaya` : JUDUL_SITUS;
  return {
    ...(judul ? { title: judul } : {}),
    description: deskripsi,
    alternates: { canonical: jalur },
    openGraph: { ...DASAR_OPEN_GRAPH, url: jalur, title: judulLengkap, description: deskripsi, images: [GAMBAR_OG] },
    twitter: { card: "summary_large_image", title: judulLengkap, description: deskripsi, images: [GAMBAR_OG] },
  };
}
