import { describe, expect, it } from "vitest";
import { buatCsv, csvTransaksi, namaBerkasTransaksi, selCsv, waktuWibCsv } from "@/lib/csv";
import type { TransaksiAdmin } from "@/lib/types";

describe("sel CSV", () => {
  it.each(["=1+1", "+62812", "-5", "@SUM(A1)", "\tisi", "\risi"])("awalan rumus %j diberi tanda kutip tunggal", (nilai) => {
    expect(selCsv(nilai).replace(/^"|"$/g, "").startsWith(`'${nilai[0]}`)).toBe(true);
  });

  it("=HYPERLINK berisi titik koma tetap aman dan dikutip", () => {
    expect(selCsv('=HYPERLINK("http://x";"klik")')).toBe('"\'=HYPERLINK(""http://x"";""klik"")"');
  });

  it("titik koma, kutip ganda, dan baris baru dikutip", () => {
    expect(selCsv("Budi; Ani")).toBe('"Budi; Ani"');
    expect(selCsv('Kata "kunci"')).toBe('"Kata ""kunci"""');
    expect(selCsv("baris\nbaru")).toBe('"baris\nbaru"');
  });

  it("teks biasa, angka, dan nilai kosong", () => {
    expect(selCsv("NDL-123")).toBe("NDL-123");
    expect(selCsv("a=b")).toBe("a=b");
    expect(selCsv(39000)).toBe("39000");
    expect(selCsv(null)).toBe("");
    expect(selCsv(undefined)).toBe("");
  });
});

describe("berkas CSV", () => {
  it("diawali BOM UTF-8, pemisah titik koma, dan baris CRLF", () => {
    const csv = buatCsv([["a", "b"], ["c", 1]]);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    expect(csv.slice(1)).toBe("a;b\r\nc;1\r\n");
  });

  it("waktu WIB dari ISO UTC", () => {
    expect(waktuWibCsv("2026-12-20T10:10:00Z")).toBe("2026-12-20 17:10");
    expect(waktuWibCsv("2026-12-31T18:30:00Z")).toBe("2027-01-01 01:30");
    expect(waktuWibCsv(null)).toBe("");
  });

  it("kolom transaksi sesuai urutan dan nilai berbahaya dinetralkan", () => {
    const t: TransaksiAdmin = {
      orderId: "NDL-1",
      paket: "premium_bulanan",
      nominal: 39000,
      metode: "QRIS",
      status: "berhasil",
      dibuat: "2026-12-20T10:10:00Z",
      dibayar: "2026-12-20T10:15:00Z",
      namaPengguna: "=cmd|' /C calc'!A0",
      emailPengguna: "budi@contoh.id",
    };
    const baris = csvTransaksi([t, { ...t, orderId: "NDL-2", status: "tertunda", metode: null, dibayar: null }])
      .slice(1)
      .split("\r\n");
    expect(baris[0]).toBe(
      "ID pesanan;Nama pengguna;Email;Paket;Nominal;Metode;Status;Tanggal pesanan (WIB);Tanggal dibayar (WIB)",
    );
    expect(baris[1]).toBe(
      "NDL-1;'=cmd|' /C calc'!A0;budi@contoh.id;Premium;39000;QRIS;Berhasil;2026-12-20 17:10;2026-12-20 17:15",
    );
    expect(baris[2]).toBe("NDL-2;'=cmd|' /C calc'!A0;budi@contoh.id;Premium;39000;;Tertunda;2026-12-20 17:10;");
  });

  it("nama berkas", () => {
    expect(namaBerkasTransaksi("2026-12-20")).toBe("transaksi-nadalaya-2026-12-20.csv");
  });
});
