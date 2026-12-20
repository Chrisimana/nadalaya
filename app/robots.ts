import type { MetadataRoute } from "next";
import { HALAMAN_PUBLIK, HALAMAN_TERLARANG } from "@/lib/halamanPublik";
import { alamatSitusPublik } from "@/lib/keamanan";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: HALAMAN_PUBLIK, disallow: HALAMAN_TERLARANG },
    sitemap: `${alamatSitusPublik()}/sitemap.xml`,
  };
}
