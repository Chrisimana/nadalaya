"use client";

import { BookOpen } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { KolomCari } from "@/components/ui/KolomCari";
import { ABJAD, kelompokkanPerHuruf, saringGlosarium, slugIstilah } from "@/lib/cariGlosarium";
import { GLOSARIUM } from "@/lib/glosarium";

export function DaftarGlosarium() {
  const [kata, setKata] = useState("");
  const hasil = useMemo(() => saringGlosarium(GLOSARIUM, kata), [kata]);
  const kelompok = useMemo(() => kelompokkanPerHuruf(hasil), [hasil]);
  const hurufAda = new Set(kelompok.map((k) => k.huruf));

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4">
        <KolomCari
          label="Cari istilah"
          nilai={kata}
          onUbah={setKata}
          placeholder="Cari istilah, mis. interval atau kuota"
          className="sm:max-w-md"
        />
        <nav aria-label="Navigasi huruf">
          <ul className="flex flex-wrap gap-1.5">
            {ABJAD.map((huruf) => (
              <li key={huruf}>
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
        <p role="status" className="text-sm text-redup">
          {kata.trim()
            ? `${hasil.length} istilah cocok dengan pencarian.`
            : `${GLOSARIUM.length} istilah.`}
        </p>
      </div>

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
          className="scroll-mt-24"
        >
          <h2
            id={`judul-huruf-${huruf.toLowerCase()}`}
            className="border-b border-garis pb-2 font-serif text-3xl font-semibold text-nada-900"
          >
            {huruf}
          </h2>
          <dl className="mt-4 flex flex-col gap-5">
            {istilah.map((i) => (
              <div key={i.istilah} id={slugIstilah(i.istilah)} className="scroll-mt-24">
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
    </div>
  );
}
