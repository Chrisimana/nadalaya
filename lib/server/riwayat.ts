import "server-only";

import { hasilHapusRiwayat } from "@/lib/hapusRiwayat";
import { PEMBATAS } from "@/lib/pembatas";
import type { ItemRiwayat, JenisMateri } from "@/lib/types";
import { klienAdmin } from "@/lib/supabase/admin";
import { batasi } from "./pembatas";

export const KOLOM_RIWAYAT = "id, materi_id, skor, created_at, materi_latihan(judul, jenis)";

export type BarisRiwayat = {
  id: string;
  materi_id: string;
  skor: number;
  created_at: string;
  materi_latihan: { judul: string; jenis: JenisMateri } | null;
};

// [UC-14] Hak hapus langsung dari browser dicabut (migrasi-07), jadi penghapusan hanya lewat
// sini: pembatas dulu, lalu fungsi hapus_riwayat yang hanya menghapus baris milik uid.
// Baris sesi_analisis tidak disentuh agar kuota harian tidak bertambah.
export async function hapusRiwayatPengguna(uid: string, id?: string) {
  await batasi([[PEMBATAS.hapusRiwayatPengguna, uid]]);
  const { data, error } = await klienAdmin().rpc("hapus_riwayat", {
    p_user: uid,
    p_riwayat: id ?? null,
  } as never);
  return hasilHapusRiwayat({ data, error }, { satu: !!id });
}

export function keItemRiwayat(baris: BarisRiwayat): ItemRiwayat {
  return {
    id: baris.id,
    materiId: baris.materi_id,
    judulMateri: baris.materi_latihan?.judul ?? "Materi dihapus",
    jenis: baris.materi_latihan?.jenis ?? "melodi",
    skor: baris.skor,
    tanggal: baris.created_at,
  };
}
