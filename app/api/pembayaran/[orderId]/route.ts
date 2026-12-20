import { KOLOM_TRANSAKSI, keTransaksi, type BarisTransaksi } from "@/lib/server/pembayaran";
import { wajibLogin } from "@/lib/server/pengguna";
import { GalatRute, rute } from "@/lib/server/respons";

const POLA_ORDER_ID = /^[A-Za-z0-9_.~-]{1,64}$/;

export const GET = rute(async (_req: Request, { params }: RouteContext<"/api/pembayaran/[orderId]">) => {
  const { supabase } = await wajibLogin();
  const { orderId } = await params;
  if (!POLA_ORDER_ID.test(orderId)) throw new GalatRute(400, "ID pesanan tidak valid.", "permintaan_tidak_valid");

  // Klien sesi pengguna: RLS hanya mengizinkan transaksi milik sendiri.
  const { data, error } = await supabase
    .from("transaksi")
    .select(KOLOM_TRANSAKSI)
    .eq("order_id", orderId)
    .maybeSingle<BarisTransaksi>();
  if (error) throw error;
  if (!data) throw new GalatRute(404, "Transaksi tidak ditemukan.", "transaksi_tidak_ditemukan");

  return Response.json({ transaksi: keTransaksi(data) });
});
