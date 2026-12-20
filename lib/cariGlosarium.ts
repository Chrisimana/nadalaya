import type { Istilah } from "@/lib/glosarium";

export const ABJAD = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

/** Anchor istilah, mis. "MIDI" → "midi", "Mayor dan minor (interval)" → "mayor-dan-minor-interval". */
export function slugIstilah(istilah: string) {
  return istilah
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function hurufAwal(istilah: string) {
  return istilah.normalize("NFD").charAt(0).toUpperCase();
}

/** Menyaring istilah, keterangan, dan definisi tanpa memedulikan huruf besar/kecil. */
export function saringGlosarium(daftar: Istilah[], kata: string): Istilah[] {
  const cari = kata.trim().toLocaleLowerCase("id");
  if (!cari) return daftar;
  return daftar.filter((i) =>
    [i.istilah, i.keterangan, i.definisi].some((teks) => teks.toLocaleLowerCase("id").includes(cari)),
  );
}

export function kelompokkanPerHuruf(daftar: Istilah[]): { huruf: string; istilah: Istilah[] }[] {
  const kelompok = new Map<string, Istilah[]>();
  for (const i of daftar) {
    const huruf = hurufAwal(i.istilah);
    kelompok.set(huruf, [...(kelompok.get(huruf) ?? []), i]);
  }
  return [...kelompok.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([huruf, istilah]) => ({ huruf, istilah }));
}
