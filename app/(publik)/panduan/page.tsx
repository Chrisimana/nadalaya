import { ArrowUp, ListTree } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BabPanduanTampil, DaftarIsiPanduan } from "@/components/panduan/IsiPanduan";
import { KepalaHalaman } from "@/components/publik/KepalaHalaman";
import { metadataPublik } from "@/lib/metadata";
import { PANDUAN } from "@/lib/panduan";

export const metadata: Metadata = metadataPublik({
  judul: "Panduan Pengguna",
  deskripsi:
    "Cara memakai Nadalaya langkah demi langkah: mendaftar, berlatih dan membaca hasil analisis nada, melihat riwayat dan progres, serta berlangganan Premium.",
  jalur: "/panduan",
});

export default function HalamanPanduan() {
  return (
    <div id="atas" className="flex flex-col">
      <KepalaHalaman judul="Panduan Pengguna">
        Langkah demi langkah memakai Nadalaya, dari mendaftar akun sampai membaca hasil latihan dan
        berlangganan. Penjelasan istilah musik tersedia di{" "}
        <Link href="/glosarium" className="font-semibold text-nada-700 underline-offset-4 hover:underline">
          Glosarium
        </Link>
        .
      </KepalaHalaman>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <details className="group rounded-2xl border border-garis bg-white lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold text-tinta">
              <ListTree className="size-4 text-nada-600" aria-hidden="true" />
              Daftar isi
            </summary>
            <nav aria-label="Daftar isi panduan" className="border-t border-garis px-4 py-4">
              <DaftarIsiPanduan panduan={PANDUAN} />
            </nav>
          </details>
          <nav aria-label="Daftar isi panduan" className="hidden lg:block">
            <p className="mb-3 text-xs font-bold tracking-wide text-tinta uppercase">Daftar isi</p>
            <DaftarIsiPanduan panduan={PANDUAN} />
          </nav>
        </aside>

        <div className="flex max-w-4xl min-w-0 flex-col gap-14">
          {PANDUAN.map((bab) => (
            <BabPanduanTampil key={bab.id} bab={bab} />
          ))}
          <a
            href="#atas"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-nada-700 underline-offset-4 hover:underline"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            Kembali ke atas
          </a>
        </div>
      </div>
    </div>
  );
}
