"use client";

import { BookOpen } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { KolomCari } from "@/components/ui/KolomCari";
import { TombolKeAtas } from "@/components/ui/TombolKeAtas";
import { ABJAD, cariGlosarium, kelompokkanPerHuruf, slugIstilah } from "@/lib/cariGlosarium";
import { GLOSARIUM } from "@/lib/glosarium";

// Jarak gulir anker = tinggi navbar (4rem) + tinggi bagian yang menempel + sedikit ruang.
const KELAS_JARAK_ANKER = "scroll-mt-[calc(5rem+var(--tinggi-tempel,8rem))]";

function teksStatus(kata: string, jumlah: number, jalur: "semua" | "nama" | "definisi") {
  const tampil = kata.trim().replace(/\s+/g, " ");
  if (jalur === "semua") return `${GLOSARIUM.length} istilah.`;
  if (jumlah === 0) return `Tidak ada istilah yang cocok dengan "${tampil}".`;
  if (jalur === "nama") return `${jumlah} istilah cocok dengan pencarian.`;
  return `Tidak ada istilah bernama "${tampil}". Istilah berikut menyebutnya dalam penjelasan:`;
}

export function DaftarGlosarium() {
  const [kata, setKata] = useState("");
  const hasil = useMemo(() => cariGlosarium(GLOSARIUM, kata), [kata]);
  const kelompok = useMemo(() => kelompokkanPerHuruf(hasil.istilah), [hasil]);
  const hurufAda = new Set(kelompok.map((k) => k.huruf));
  const wadah = useRef<HTMLDivElement>(null);
  const tempel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tempel.current;
    if (!el) return;
    const amati = new ResizeObserver(() => {
      wadah.current?.style.setProperty("--tinggi-tempel", `${el.offsetHeight}px`);
    });
    amati.observe(el);
    return () => amati.disconnect();
  }, []);

  return (
    <div ref={wadah} className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pt-6 pb-12 sm:px-6">
      {/* Anak langsung pembungkus daftar agar tetap menempel sepanjang daftar istilah. */}
      <div
        ref={tempel}
        className="sticky top-16 z-30 -mx-4 flex flex-col gap-3 border-b border-garis bg-krem px-4 pt-6 pb-3 sm:-mx-6 sm:px-6"
      >
        <KolomCari
          label="Cari istilah"
          nilai={kata}
          onUbah={setKata}
          placeholder="Cari istilah, mis. interval atau kuota"
          className="sm:max-w-md"
        />
        <nav aria-label="Navigasi huruf">
          <ul className="scrollbar-tipis flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {ABJAD.map((huruf) => (
              <li key={huruf} className="shrink-0">
                {hurufAda.has(huruf) ? (
                  <a
                    href={`#huruf-${huruf.toLowerCase()}`}
                    className="flex size-9 items-center justify-center rounded-lg border border-garis bg-white text-sm font-semibold text-nada-800 hover:border-nada-300 hover:bg-nada-50 focus-visible:outline-2 focus-visible:outline-kuningan-400"
                  >
                    {huruf}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="flex size-9 cursor-not-allowed items-center justify-center rounded-lg text-sm font-semibold text-redup/40"
                  >
                    {huruf}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p role="status" className="-mt-4 text-sm text-redup">
        {teksStatus(kata, hasil.istilah.length, hasil.jalur)}
      </p>

      {kelompok.length === 0 && (
        <EmptyState
          ikon={BookOpen}
          judul="Istilah tidak ditemukan"
          deskripsi="Coba kata kunci lain atau kosongkan kolom pencarian."
        />
      )}

      {kelompok.map(({ huruf, istilah }) => (
        <section
          key={huruf}
          id={`huruf-${huruf.toLowerCase()}`}
          aria-labelledby={`judul-huruf-${huruf.toLowerCase()}`}
          className={KELAS_JARAK_ANKER}
        >
          <h2
            id={`judul-huruf-${huruf.toLowerCase()}`}
            className="border-b border-garis pb-2 font-serif text-3xl font-semibold text-nada-900"
          >
            {huruf}
          </h2>
          <dl className="mt-4 flex flex-col gap-5">
            {istilah.map((i) => (
              <div key={i.istilah} id={slugIstilah(i.istilah)} className={KELAS_JARAK_ANKER}>
                <dt className="font-bold text-tinta">
                  {i.istilah}
                  {i.keterangan && <i className="font-normal text-redup"> ({i.keterangan})</i>}
                </dt>
                <dd className="mt-1 leading-relaxed text-redup">{i.definisi}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <TombolKeAtas />
    </div>
  );
}
