import type { MetadataRoute } from "next";
import { HALAMAN_PUBLIK } from "@/lib/halamanPublik";
import { alamatSitusPublik } from "@/lib/keamanan";

export default function sitemap(): MetadataRoute.Sitemap {
  const situs = alamatSitusPublik();
  return HALAMAN_PUBLIK.map((jalur) => ({
    url: `${situs}${jalur === "/" ? "" : jalur}`,
    changeFrequency: "monthly",
    priority: jalur === "/" ? 1 : 0.7,
  }));
}
