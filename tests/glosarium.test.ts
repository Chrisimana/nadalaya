import { describe, expect, it } from "vitest";
import { hurufAwal, kelompokkanPerHuruf, saringGlosarium, slugIstilah } from "@/lib/cariGlosarium";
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

  it("pencarian tanpa memedulikan huruf besar/kecil di istilah, keterangan, dan definisi", () => {
    expect(saringGlosarium(GLOSARIUM, "midi").map((i) => i.istilah)).toContain("MIDI");
    expect(saringGlosarium(GLOSARIUM, "DYNAMIC TIME").map((i) => i.istilah)).toEqual(["DTW"]);
    expect(saringGlosarium(GLOSARIUM, "rp99.000").map((i) => i.istilah)).toContain("Paket Persiapan Tes");
    expect(saringGlosarium(GLOSARIUM, "   ")).toHaveLength(82);
    expect(saringGlosarium(GLOSARIUM, "zzzz")).toEqual([]);
  });

  it("dikelompokkan per huruf tanpa istilah yang hilang", () => {
    const kelompok = kelompokkanPerHuruf(GLOSARIUM);
    expect(kelompok.reduce((n, k) => n + k.istilah.length, 0)).toBe(82);
    expect(kelompok.map((k) => k.huruf)).not.toContain("X");
    expect(kelompok[0].huruf).toBe("A");
  });
});
