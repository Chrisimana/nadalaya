import { csvTransaksi, namaBerkasTransaksi } from "@/lib/csv";
import { tanggalWib, wajibAdmin } from "@/lib/server/admin";
import { rute } from "@/lib/server/respons";
import { ambilTransaksiAdmin } from "@/lib/server/transaksi-admin";

export const GET = rute(async (req: Request) => {
  await wajibAdmin();
  const transaksi = await ambilTransaksiAdmin(new URL(req.url).searchParams);
  return new Response(csvTransaksi(transaksi), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${namaBerkasTransaksi(tanggalWib(new Date()))}"`,
      "Cache-Control": "no-store",
    },
  });
});
