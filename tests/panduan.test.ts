import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PANDUAN, type BlokPanduan } from "@/lib/panduan";
import { pecahTebal, uraiTeksPanduan } from "@/lib/teksPanduan";

const semuaBlok: BlokPanduan[] = PANDUAN.flatMap((bab) => [...bab.pengantar, ...bab.subbab.flatMap((s) => s.blok)]);

describe("pengubah **...**", () => {
  it("teks tanpa tanda bintang tetap satu potongan biasa", () => {
    expect(pecahTebal("Tekan tombol Rekam.")).toEqual([{ teks: "Tekan tombol Rekam.", tebal: false }]);
  });

  it("pasangan ** menjadi tebal", () => {
    expect(pecahTebal("Tekan **Putar Acuan** lalu **Rekam**.")).toEqual([
      { teks: "Tekan ", tebal: false },
      { teks: "Putar Acuan", tebal: true },
      { teks: " lalu ", tebal: false },
      { teks: "Rekam", tebal: true },
      { teks: ".", tebal: false },
    ]);
    expect(pecahTebal("**Catatan:** isi")).toEqual([
      { teks: "Catatan:", tebal: true },
      { teks: " isi", tebal: false },
    ]);
  });

  it("tanda ** tanpa pasangan ditampilkan apa adanya", () => {
    expect(pecahTebal("Harga **Rp39.000")).toEqual([{ teks: "Harga **Rp39.000", tebal: false }]);
    expect(pecahTebal("**a** dan **b")).toEqual([
      { teks: "a", tebal: true },
      { teks: " dan **b", tebal: false },
    ]);
  });

  it("alamat situs menjadi tautan relatif tanpa titik akhir kalimat", () => {
    expect(uraiTeksPanduan("Buka https://nadalaya-app.netlify.app/glosarium.")).toEqual([
      { teks: "Buka ", tebal: false },
      { teks: "https://nadalaya-app.netlify.app/glosarium", tebal: false, tautan: "/glosarium" },
      { teks: ".", tebal: false },
    ]);
    expect(uraiTeksPanduan("yaitu https://nadalaya-app.netlify.app.")[1]).toEqual({
      teks: "https://nadalaya-app.netlify.app",
      tebal: false,
      tautan: "/",
    });
  });
});

describe("data panduan", () => {
  it("semua id bab dan subbab unik", () => {
    const id = PANDUAN.flatMap((bab) => [bab.id, ...bab.subbab.map((s) => s.id)]);
    expect(new Set(id).size).toBe(id.length);
  });

  it("setiap berkas gambar ada di public/panduan/", () => {
    const gambar = semuaBlok.filter((b) => b.jenis === "gambar");
    expect(gambar.length).toBeGreaterThan(0);
    for (const g of gambar) {
      expect(g.berkas.startsWith("/panduan/"), g.berkas).toBe(true);
      expect(existsSync(join(process.cwd(), "public", g.berkas)), g.berkas).toBe(true);
    }
  });

  it("jumlah kolom setiap baris tabel sama dengan kepala", () => {
    const tabel = semuaBlok.filter((b) => b.jenis === "tabel");
    expect(tabel.length).toBeGreaterThan(0);
    for (const t of tabel) {
      for (const baris of t.baris) expect(baris, `Tabel ${t.nomor}`).toHaveLength(t.kepala.length);
    }
  });
});
