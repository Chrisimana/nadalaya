import { describe, expect, it } from "vitest";
import { cariGlosarium, hurufAwal, kelompokkanPerHuruf, slugIstilah } from "@/lib/cariGlosarium";
import { GLOSARIUM } from "@/lib/glosarium";

describe("glosarium", () => {
  it("berisi 82 istilah urut A–Z dengan slug unik", () => {
    expect(GLOSARIUM).toHaveLength(82);
    const slug = GLOSARIUM.map((i) => slugIstilah(i.istilah));
    expect(new Set(slug).size).toBe(82);
    expect(slug.every((s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s))).toBe(true);
    const huruf = GLOSARIUM.map((i) => hurufAwal(i.istilah));
    expect([...huruf].sort()).toEqual(huruf);
  });

  it("slug istilah", () => {
    expect(slugIstilah("MIDI")).toBe("midi");
    expect(slugIstilah("Mayor dan minor (interval)")).toBe("mayor-dan-minor-interval");
    expect(slugIstilah("Uji Coba Premium")).toBe("uji-coba-premium");
  });

  const nama = (kata: string) => cariGlosarium(GLOSARIUM, kata).istilah.map((i) => i.istilah);

  it("pencarian mengutamakan nama istilah", () => {
    expect(nama("virtual account")).toEqual(["Virtual Account"]);
    expect(cariGlosarium(GLOSARIUM, "virtual account").jalur).toBe("nama");
    expect(nama("midi")).toContain("MIDI");
    expect(nama("DYNAMIC TIME")).toEqual(["DTW"]);
  });

  it("kata yang hanya ada di definisi ditemukan lewat jalur cadangan", () => {
    const hasil = cariGlosarium(GLOSARIUM, "rp99.000");
    expect(hasil.jalur).toBe("definisi");
    expect(hasil.istilah.map((i) => i.istilah)).toContain("Paket Persiapan Tes");
    expect(cariGlosarium(GLOSARIUM, "dompet digital").istilah.map((i) => i.istilah)).toContain("Midtrans");
  });

  it("huruf besar-kecil dan spasi berlebih tidak berpengaruh", () => {
    expect(nama("  VIRTUAL    Account ")).toEqual(["Virtual Account"]);
    expect(nama("dynamic\ttime")).toEqual(["DTW"]);
    expect(cariGlosarium(GLOSARIUM, "   ")).toEqual({ istilah: GLOSARIUM, jalur: "semua" });
    expect(cariGlosarium(GLOSARIUM, "zzzz")).toEqual({ istilah: [], jalur: "definisi" });
  });

  it("dikelompokkan per huruf tanpa istilah yang hilang", () => {
    const kelompok = kelompokkanPerHuruf(GLOSARIUM);
    expect(kelompok.reduce((n, k) => n + k.istilah.length, 0)).toBe(82);
    expect(kelompok.map((k) => k.huruf)).not.toContain("X");
    expect(kelompok[0].huruf).toBe("A");
  });
});
