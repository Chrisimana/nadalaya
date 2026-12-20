import type { Metadata } from "next";
import Link from "next/link";
import { BabPanduanTampil } from "@/components/panduan/IsiPanduan";
import { NavigasiPanduan, type ItemDaftarIsi } from "@/components/panduan/NavigasiPanduan";
import { KepalaHalaman } from "@/components/publik/KepalaHalaman";
import { TombolKeAtas } from "@/components/ui/TombolKeAtas";
import { metadataPublik } from "@/lib/metadata";
import { PANDUAN } from "@/lib/panduan";

export const metadata: Metadata = metadataPublik({
  judul: "Panduan Pengguna",
  deskripsi:
    "Cara memakai Nadalaya langkah demi langkah: mendaftar, berlatih dan membaca hasil analisis nada, melihat riwayat dan progres, serta berlangganan Premium.",
  jalur: "/panduan",
});

// Hanya judul dan id yang dikirim ke klien; isi panduan tetap dirender di server.
const DAFTAR_ISI: ItemDaftarIsi[] = PANDUAN.map((bab) => ({
  id: bab.id,
  nomor: bab.nomor,
  judul: bab.judul,
  subbab: bab.subbab.map(({ id, nomor, judul }) => ({ id, nomor, judul })),
}));

export default function HalamanPanduan() {
  return (
    <div className="flex flex-col">
      <KepalaHalaman judul="Panduan Pengguna">
        Langkah demi langkah memakai Nadalaya, dari mendaftar akun sampai membaca hasil latihan dan
        berlangganan. Penjelasan istilah musik tersedia di{" "}
        <Link href="/glosarium" className="font-semibold text-nada-700 underline-offset-4 hover:underline">
          Glosarium
        </Link>
        .
      </KepalaHalaman>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
        <NavigasiPanduan daftar={DAFTAR_ISI} />

        <div className="flex max-w-4xl min-w-0 flex-col gap-14">
          {PANDUAN.map((bab) => (
            <BabPanduanTampil key={bab.id} bab={bab} />
          ))}
        </div>
      </div>

      <TombolKeAtas />
    </div>
  );
}
