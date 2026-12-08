import { GalatRute } from "@/lib/galatRute";
import { ringkasGalat } from "@/lib/permintaan";
import { migrasiBelumDijalankan } from "@/lib/sesiAnalisis";

export const PESAN_RIWAYAT_TIDAK_DITEMUKAN = "Riwayat tidak ditemukan.";
export const PESAN_GAGAL_HAPUS_RIWAYAT = "Riwayat gagal dihapus. Silakan coba lagi.";

export type HasilHapus = {
  data: unknown;
  error: { code?: string; message?: string } | null;
};

// [UC-14] Menerjemahkan hasil fungsi hapus_riwayat menjadi isi respons atau GalatRute.
// Riwayat yang tidak ada dan milik orang lain sama-sama 404 agar keberadaannya tidak bocor.
export function hasilHapusRiwayat(hasil: HasilHapus, opsi: { satu: boolean }): { terhapus: number } {
  if (hasil.error || typeof hasil.data !== "number") {
    const sebab = hasil.error ? ringkasGalat(hasil.error) : "hasil tidak valid";
    const saran = migrasiBelumDijalankan(hasil.error) ? " (jalankan migrasi-07-hapus-riwayat.sql)" : "";
    console.error(`[riwayat] gagal menghapus riwayat${saran}:`, sebab);
    throw new GalatRute(500, PESAN_GAGAL_HAPUS_RIWAYAT, "gagal_hapus_riwayat");
  }
  const terhapus = hasil.data;
  if (opsi.satu && terhapus === 0) {
    throw new GalatRute(404, PESAN_RIWAYAT_TIDAK_DITEMUKAN, "riwayat_tidak_ditemukan");
  }
  return { terhapus };
}
