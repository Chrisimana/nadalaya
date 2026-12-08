import { wajibLogin, wajibPremium } from "@/lib/server/pengguna";
import { rute } from "@/lib/server/respons";
import { hapusRiwayatPengguna, KOLOM_RIWAYAT, keItemRiwayat, type BarisRiwayat } from "@/lib/server/riwayat";
import { klienAdmin } from "@/lib/supabase/admin";

export const GET = rute(async () => {
  const konteks = await wajibLogin();
  wajibPremium(konteks);

  // Klien admin agar judul materi yang sudah dinonaktifkan tetap terbaca.
  const { data, error } = await klienAdmin()
    .from("riwayat_latihan")
    .select(KOLOM_RIWAYAT)
    .eq("user_id", konteks.uid)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;

  return Response.json({ riwayat: (data as unknown as BarisRiwayat[]).map(keItemRiwayat) });
});

// [UC-14] Menghapus semua riwayat milik pengguna. Tanpa wajibPremium agar pengguna yang
// paketnya kembali ke Gratis tetap dapat menghapus datanya.
export const DELETE = rute(async () => {
  const { uid } = await wajibLogin();
  return Response.json(await hapusRiwayatPengguna(uid));
});
