import { describe, expect, it } from "vitest";
import { TAUTAN_PUBLIK } from "@/lib/navigasi";

describe("navigasi publik", () => {
  it("tidak memiliki href yang dobel", () => {
    const href = TAUTAN_PUBLIK.map((t) => t.href);
    expect(new Set(href).size).toBe(href.length);
  });

  it("urutannya Beranda, Harga, Tentang, Glosarium, Panduan", () => {
    expect(TAUTAN_PUBLIK.map((t) => t.label)).toEqual([
      "Beranda",
      "Harga",
      "Tentang",
      "Glosarium",
      "Panduan",
    ]);
  });
});
