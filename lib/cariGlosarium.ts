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

export function normalkanKata(kata: string) {
  return kata.trim().replace(/\s+/g, " ").toLocaleLowerCase("id");
}

export type HasilCariGlosarium = {
  istilah: Istilah[];
  /** "nama" bila cocok dengan nama istilah, "definisi" bila hanya ditemukan di penjelasan. */
  jalur: "semua" | "nama" | "definisi";
};

/** Nama istilah (termasuk keterangannya) diutamakan; definisi hanya dicari bila tidak ada nama yang cocok. */
export function cariGlosarium(daftar: Istilah[], kata: string): HasilCariGlosarium {
  const cari = normalkanKata(kata);
  if (!cari) return { istilah: daftar, jalur: "semua" };
  const memuat = (teks: string) => normalkanKata(teks).includes(cari);
  const lewatNama = daftar.filter((i) => memuat(i.istilah) || memuat(i.keterangan));
  if (lewatNama.length > 0) return { istilah: lewatNama, jalur: "nama" };
  return { istilah: daftar.filter((i) => memuat(i.definisi)), jalur: "definisi" };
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
