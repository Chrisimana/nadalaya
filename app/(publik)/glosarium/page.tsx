import type { Metadata } from "next";
import { DaftarGlosarium } from "@/components/glosarium/DaftarGlosarium";
import { KepalaHalaman } from "@/components/publik/KepalaHalaman";
import { metadataPublik } from "@/lib/metadata";

export const metadata: Metadata = metadataPublik({
  judul: "Glosarium",
  deskripsi:
    "Daftar istilah musik dan istilah di Nadalaya, dari acuan, interval, dan tangga nada sampai kuota analisis dan Uji Coba Premium.",
  jalur: "/glosarium",
});

export default function HalamanGlosarium() {
  return (
    <>
      <KepalaHalaman judul="Glosarium">
        Penjelasan singkat istilah musik dan istilah yang dipakai di Nadalaya.
      </KepalaHalaman>
      <DaftarGlosarium />
    </>
  );
}
