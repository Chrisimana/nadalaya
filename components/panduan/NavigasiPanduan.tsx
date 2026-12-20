"use client";

import { ListTree } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ItemDaftarIsi = {
  id: string;
  nomor: string;
  judul: string;
  subbab: { id: string; nomor: string; judul: string }[];
};

type Aktif = { bab: string; subbab: string | null };

// Pita pengamatan: dari bawah header (6rem) sampai 40% tinggi layar.
const PITA_PENGAMATAN = "-96px 0px -60% 0px";

function useBagianAktif(daftar: ItemDaftarIsi[]) {
  const [aktif, setAktif] = useState<Aktif | null>(null);

  useEffect(() => {
    const terlihat = new Set<string>();
    const urutanBab = daftar.map((b) => b.id);
    const babDari = new Map(daftar.flatMap((b) => b.subbab.map((s) => [s.id, b.id] as const)));
    const urutanSubbab = [...babDari.keys()];

    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const e of entri) {
          if (e.isIntersecting) terlihat.add(e.target.id);
          else terlihat.delete(e.target.id);
        }
        const bab = urutanBab.find((id) => terlihat.has(id));
        if (!bab) return;
        const subbab = urutanSubbab.find((id) => terlihat.has(id) && babDari.get(id) === bab) ?? null;
        setAktif((lama) => (lama?.bab === bab && lama.subbab === subbab ? lama : { bab, subbab }));
      },
      { rootMargin: PITA_PENGAMATAN },
    );

    for (const id of [...urutanBab, ...urutanSubbab]) {
      const el = document.getElementById(id);
      if (el) pengamat.observe(el);
    }
    return () => pengamat.disconnect();
  }, [daftar]);

  return aktif;
}

function DaftarIsi({
  daftar,
  aktif,
  ringkas,
  onPilih,
}: {
  daftar: ItemDaftarIsi[];
  aktif: Aktif | null;
  /** Hanya menampilkan subbab dari bab yang sedang aktif. */
  ringkas?: boolean;
  onPilih?: () => void;
}) {
  return (
    <ol className="flex flex-col gap-1 text-sm">
      {daftar.map((bab) => {
        const babAktif = aktif?.bab === bab.id;
        const tampilkanSubbab = bab.subbab.length > 0 && (!ringkas || aktif === null || babAktif);
        return (
          <li key={bab.id}>
            <a
              href={`#${bab.id}`}
              onClick={onPilih}
              data-aktif={babAktif && !aktif?.subbab ? "" : undefined}
              aria-current={babAktif && !aktif?.subbab ? "location" : undefined}
              className={cn(
                "block rounded-lg px-2 py-1.5 font-semibold transition-colors",
                babAktif ? "text-nada-800" : "text-tinta hover:bg-nada-50 hover:text-nada-800",
                babAktif && !aktif?.subbab && "bg-nada-100",
              )}
            >
              Bab {bab.nomor} {bab.judul}
            </a>
            {tampilkanSubbab && (
              <ol className="mt-1 mb-1 ml-2 flex flex-col gap-0.5 border-l border-garis pl-2">
                {bab.subbab.map((s) => {
                  const subAktif = aktif?.subbab === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={onPilih}
                        data-aktif={subAktif ? "" : undefined}
                        aria-current={subAktif ? "location" : undefined}
                        className={cn(
                          "block rounded-lg px-2 py-1 transition-colors",
                          subAktif
                            ? "bg-nada-100 font-medium text-nada-800"
                            : "text-redup hover:bg-nada-50 hover:text-nada-800",
                        )}
                      >
                        {s.nomor} {s.judul}
                      </a>
                    </li>
                  );
                })}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function NavigasiPanduan({ daftar }: { daftar: ItemDaftarIsi[] }) {
  const aktif = useBagianAktif(daftar);
  const lipatan = useRef<HTMLDetailsElement>(null);
  const gulirSamping = useRef<HTMLDivElement>(null);

  // Menggulir sidebar saja (bukan halaman) agar item aktif tetap terlihat.
  useEffect(() => {
    const wadah = gulirSamping.current;
    if (!wadah || wadah.clientHeight === 0 || !aktif) return;
    const item = wadah.querySelector<HTMLElement>("[data-aktif]");
    if (!item) return;
    const kotakWadah = wadah.getBoundingClientRect();
    const kotakItem = item.getBoundingClientRect();
    const jarak = 32;
    if (kotakItem.top < kotakWadah.top + jarak || kotakItem.bottom > kotakWadah.bottom - jarak) {
      const tujuan =
        wadah.scrollTop + kotakItem.top - kotakWadah.top - wadah.clientHeight / 2 + kotakItem.height / 2;
      const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      wadah.scrollTo({ top: Math.max(0, tujuan), behavior: kurangiGerak ? "auto" : "smooth" });
    }
  }, [aktif]);

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <details ref={lipatan} className="group rounded-2xl border border-garis bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold text-tinta">
          <ListTree className="size-4 text-nada-600" aria-hidden="true" />
          Daftar isi
        </summary>
        <nav aria-label="Daftar isi panduan" className="border-t border-garis px-2 py-3">
          <DaftarIsi
            daftar={daftar}
            aktif={aktif}
            onPilih={() => {
              if (lipatan.current) lipatan.current.open = false;
            }}
          />
        </nav>
      </details>
      <nav aria-label="Daftar isi panduan" className="hidden lg:block">
        <p className="mb-2 px-2 text-xs font-bold tracking-wide text-tinta uppercase">Daftar isi</p>
        <div
          ref={gulirSamping}
          className="scrollbar-tipis max-h-[calc(100vh-9rem)] overflow-y-auto overscroll-contain pr-1"
        >
          <DaftarIsi daftar={daftar} aktif={aktif} ringkas />
        </div>
      </nav>
    </aside>
  );
}
