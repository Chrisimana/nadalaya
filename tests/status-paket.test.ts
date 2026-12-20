import { describe, expect, it } from "vitest";
import { bolehUjiCoba, labelSisa, pengingatMasaAktif, ringkasPaket, sisaHari } from "@/lib/statusPaket";

const SEKARANG = new Date("2026-10-23T10:00:00Z");
const JAM = 60 * 60 * 1000;
const tambah = (ms: number) => new Date(SEKARANG.getTime() + ms).toISOString();

describe("sisa hari", () => {
  it("tepat 7 hari → 7", () => {
    expect(sisaHari(tambah(7 * 24 * JAM), SEKARANG)).toBe(7);
    expect(labelSisa(tambah(7 * 24 * JAM), SEKARANG)).toBe("Sisa 7 hari");
  });

  it("jam perangkat tertinggal 30 detik dari server tetap → 7, bukan 8", () => {
    expect(sisaHari(tambah(7 * 24 * JAM + 30_000), SEKARANG)).toBe(7);
  });

  it("6 hari 23 jam → 7", () => {
    expect(sisaHari(tambah(6 * 24 * JAM + 23 * JAM), SEKARANG)).toBe(7);
  });

  it("6 hari 1 jam → 7", () => {
    expect(sisaHari(tambah(6 * 24 * JAM + JAM), SEKARANG)).toBe(7);
  });

  it("12 jam → \"Sisa 12 jam\"", () => {
    expect(labelSisa(tambah(12 * JAM), SEKARANG)).toBe("Sisa 12 jam");
  });

  it("kurang dari 1 jam → \"Berakhir hari ini\"", () => {
    expect(labelSisa(tambah(40 * 60 * 1000), SEKARANG)).toBe("Berakhir hari ini");
  });

  it("sudah lewat → 0", () => {
    expect(sisaHari(tambah(-JAM), SEKARANG)).toBe(0);
    expect(labelSisa(tambah(-JAM), SEKARANG)).toBe("Sudah berakhir");
  });

  it("tanpa masa berlaku → null", () => {
    expect(sisaHari(null, SEKARANG)).toBeNull();
    expect(labelSisa(null, SEKARANG)).toBeNull();
  });
});

describe("ringkasan status paket", () => {
  it("Gratis tanpa masa berlaku", () => {
    expect(ringkasPaket({ statusPaket: "gratis", tanggalBerakhir: null }, SEKARANG)).toEqual({
      judul: "Gratis",
      keterangan: "Tanpa masa berlaku",
      sisaHari: null,
      labelSisa: null,
    });
  });

  it("Uji coba menampilkan tanggal berakhir dalam WIB dan sisa hari", () => {
    // 30 Oktober 2026 17.30 UTC = 31 Oktober 2026 00.30 WIB.
    const hasil = ringkasPaket(
      { statusPaket: "uji_coba", tanggalBerakhir: "2026-10-30T17:30:00Z" },
      SEKARANG,
    );
    expect(hasil.judul).toBe("Uji Coba Premium");
    expect(hasil.keterangan).toBe("Uji Coba Premium, berakhir 31 Oktober 2026, 00.30 WIB");
    expect(hasil.sisaHari).toBe(8);
    expect(hasil.labelSisa).toBe("Sisa 8 hari");
  });

  it("Premium menampilkan label Premium", () => {
    const hasil = ringkasPaket({ statusPaket: "premium", tanggalBerakhir: tambah(30 * 24 * JAM) }, SEKARANG);
    expect(hasil.keterangan).toMatch(/^Premium, berakhir /);
    expect(hasil.sisaHari).toBe(30);
  });
});

describe("hak uji coba", () => {
  it("hanya Gratis yang belum pernah uji coba", () => {
    expect(bolehUjiCoba({ statusPaket: "gratis", ujiCobaDigunakan: false })).toBe(true);
    expect(bolehUjiCoba({ statusPaket: "gratis", ujiCobaDigunakan: true })).toBe(false);
    expect(bolehUjiCoba({ statusPaket: "uji_coba", ujiCobaDigunakan: true })).toBe(false);
    expect(bolehUjiCoba({ statusPaket: "premium", ujiCobaDigunakan: false })).toBe(false);
  });
});

describe("pengingat masa aktif", () => {
  const premium = (ms: number) => ({ statusPaket: "premium" as const, tanggalBerakhir: tambah(ms) });

  it("tepat 7 hari → tampil, angka sama dengan Sisa N hari", () => {
    const hasil = pengingatMasaAktif(premium(7 * 24 * JAM), SEKARANG);
    expect(hasil?.pesan).toBe(
      "Paket Premium Anda berakhir dalam 7 hari (30 Oktober 2026, 17.00 WIB).",
    );
    expect(labelSisa(tambah(7 * 24 * JAM), SEKARANG)).toBe("Sisa 7 hari");
  });

  it("jam perangkat tertinggal 30 detik dari 7 hari tetap tampil", () => {
    expect(pengingatMasaAktif(premium(7 * 24 * JAM + 30_000), SEKARANG)).not.toBeNull();
  });

  it("7 hari 1 jam (Sisa 8 hari) → tidak tampil", () => {
    expect(sisaHari(tambah(7 * 24 * JAM + JAM), SEKARANG)).toBe(8);
    expect(pengingatMasaAktif(premium(7 * 24 * JAM + JAM), SEKARANG)).toBeNull();
  });

  it("Premium → Perpanjang Paket, Uji Coba Premium → Beli Premium", () => {
    expect(pengingatMasaAktif(premium(3 * 24 * JAM), SEKARANG)?.tombol).toBe("Perpanjang Paket");
    const ujiCoba = pengingatMasaAktif({ statusPaket: "uji_coba", tanggalBerakhir: tambah(3 * 24 * JAM) }, SEKARANG);
    expect(ujiCoba?.tombol).toBe("Beli Premium");
    expect(ujiCoba?.pesan).toMatch(/^Paket Uji Coba Premium Anda berakhir dalam 3 hari \(/);
  });

  it("kurang dari sehari memakai jam, kurang dari sejam \"hari ini\"", () => {
    expect(pengingatMasaAktif(premium(12 * JAM), SEKARANG)?.pesan).toMatch(/berakhir dalam 12 jam \(/);
    expect(pengingatMasaAktif(premium(40 * 60 * 1000), SEKARANG)?.pesan).toMatch(/berakhir hari ini \(/);
  });

  it("Gratis, tanpa tanggal, atau sudah berakhir → tidak tampil", () => {
    expect(pengingatMasaAktif({ statusPaket: "gratis", tanggalBerakhir: null }, SEKARANG)).toBeNull();
    expect(pengingatMasaAktif({ statusPaket: "premium", tanggalBerakhir: null }, SEKARANG)).toBeNull();
    expect(pengingatMasaAktif(premium(-JAM), SEKARANG)).toBeNull();
  });
});
