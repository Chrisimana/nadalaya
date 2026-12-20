import Image from "next/image";
import Link from "next/link";
import type { BabPanduan, BlokPanduan, ButirPanduan } from "@/lib/panduan";
import { uraiTeksPanduan } from "@/lib/teksPanduan";

const KELAS_TAUTAN = "font-semibold text-nada-700 underline-offset-4 hover:underline";

export function TeksPanduan({ teks }: { teks: string }) {
  return uraiTeksPanduan(teks).map((p, i) => {
    const isi = p.tautan ? (
      <Link key={i} href={p.tautan} className={KELAS_TAUTAN}>
        {p.teks}
      </Link>
    ) : (
      p.teks
    );
    return p.tebal ? (
      <strong key={i} className="font-semibold text-tinta">
        {isi}
      </strong>
    ) : (
      <span key={i}>{isi}</span>
    );
  });
}

function DaftarButir({ butir, bernomor }: { butir: ButirPanduan[]; bernomor: boolean }) {
  const Daftar = bernomor ? "ol" : "ul";
  return (
    <Daftar className={bernomor ? "flex list-decimal flex-col gap-2 pl-6" : "flex list-disc flex-col gap-2 pl-6"}>
      {butir.map((b, i) => (
        <li key={i} className="pl-1 marker:text-nada-600">
          <TeksPanduan teks={b.teks} />
          {b.sub && (
            <ul className="mt-2 flex list-[circle] flex-col gap-1.5 pl-6">
              {b.sub.map((s, j) => (
                <li key={j} className="marker:text-nada-400">
                  <TeksPanduan teks={s} />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </Daftar>
  );
}

function Blok({ blok }: { blok: BlokPanduan }) {
  switch (blok.jenis) {
    case "paragraf":
      return (
        <p>
          <TeksPanduan teks={blok.teks} />
        </p>
      );
    case "catatan":
      return (
        <div className="rounded-xl border border-kuningan-200 bg-kuningan-50 p-4 text-sm leading-relaxed text-kuningan-700">
          <TeksPanduan teks={blok.teks} />
        </div>
      );
    case "langkah":
      return <DaftarButir butir={blok.butir} bernomor />;
    case "daftar":
      return <DaftarButir butir={blok.butir} bernomor={false} />;
    case "gambar":
      return (
        <figure className="flex flex-col gap-2">
          <a
            href={blok.berkas}
            target="_blank"
            rel="noopener"
            className="block self-start overflow-hidden rounded-xl border border-garis bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kuningan-400"
            style={{ maxWidth: blok.lebar }}
          >
            <Image
              src={blok.berkas}
              alt={blok.keterangan}
              width={blok.lebar}
              height={blok.tinggi}
              loading="lazy"
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="h-auto w-full"
            />
            <span className="sr-only"> (buka ukuran penuh di tab baru)</span>
          </a>
          <figcaption className="text-sm text-redup">
            Gambar {blok.nomor} {blok.keterangan}
          </figcaption>
        </figure>
      );
    case "tabel":
      return (
        <div className="overflow-x-auto rounded-2xl border border-garis bg-white">
          <table className="w-full text-sm">
            <caption className="border-b border-garis px-4 py-3 text-left font-semibold text-tinta">
              Tabel {blok.nomor} {blok.judul}
            </caption>
            <thead className="border-b border-garis bg-nada-50/60 text-left text-xs tracking-wide text-redup uppercase">
              <tr>
                {blok.kepala.map((k) => (
                  <th key={k} scope="col" className="px-4 py-3 font-semibold">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-garis">
              {blok.baris.map((baris, i) => (
                <tr key={i}>
                  {baris.map((sel, j) => (
                    <td key={j} className={j === 0 ? "px-4 py-3 font-medium text-tinta" : "px-4 py-3"}>
                      <TeksPanduan teks={sel} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function DaftarBlok({ blok }: { blok: BlokPanduan[] }) {
  return (
    <div className="flex flex-col gap-4 leading-relaxed text-redup">
      {blok.map((b, i) => (
        <Blok key={i} blok={b} />
      ))}
    </div>
  );
}

export function DaftarIsiPanduan({ panduan }: { panduan: BabPanduan[] }) {
  return (
    <ol className="flex flex-col gap-3 text-sm">
      {panduan.map((bab) => (
        <li key={bab.id}>
          <a href={`#${bab.id}`} className="font-semibold text-tinta hover:text-nada-800 hover:underline underline-offset-4">
            Bab {bab.nomor} {bab.judul}
          </a>
          {bab.subbab.length > 0 && (
            <ol className="mt-1.5 flex flex-col gap-1.5 border-l border-garis pl-3">
              {bab.subbab.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-redup hover:text-nada-800 hover:underline underline-offset-4">
                    {s.nomor} {s.judul}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </li>
      ))}
    </ol>
  );
}

export function BabPanduanTampil({ bab }: { bab: BabPanduan }) {
  return (
    <section id={bab.id} aria-labelledby={`judul-${bab.id}`} className="flex scroll-mt-24 flex-col gap-8">
      <h2
        id={`judul-${bab.id}`}
        className="border-b border-garis pb-2 font-serif text-3xl font-semibold text-nada-900"
      >
        Bab {bab.nomor} {bab.judul}
      </h2>
      {bab.pengantar.length > 0 && <DaftarBlok blok={bab.pengantar} />}
      {bab.subbab.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`judul-${s.id}`} className="flex scroll-mt-24 flex-col gap-4">
          <h3 id={`judul-${s.id}`} className="text-xl font-bold text-tinta">
            {s.nomor} {s.judul}
          </h3>
          <DaftarBlok blok={s.blok} />
        </section>
      ))}
    </section>
  );
}
