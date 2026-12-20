import { wajibAdmin } from "@/lib/server/admin";
import { rute } from "@/lib/server/respons";
import { ambilTransaksiAdmin } from "@/lib/server/transaksi-admin";

export const GET = rute(async (req: Request) => {
  await wajibAdmin();
  const transaksi = await ambilTransaksiAdmin(new URL(req.url).searchParams);
  return Response.json({ transaksi });
});
