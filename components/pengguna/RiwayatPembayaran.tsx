"use client";

import { ReceiptText } from "lucide-react";
import Link from "next/link";
import { BadgeStatusTransaksi } from "@/components/ui/BadgeStatusTransaksi";
import { EmptyState } from "@/components/ui/EmptyState";
import { GagalMuat, Kerangka } from "@/components/ui/Memuat";
import { getRiwayatPembayaran } from "@/lib/api";
import { formatRupiah, namaPaket } from "@/lib/paket";
import type { Transaksi } from "@/lib/types";
import { useMuat } from "@/lib/useMuat";
import { formatTanggal } from "@/lib/waktu";

function TautanStatus({ t }: { t: Transaksi }) {
  if (t.status !== "tertunda") return null;
  return (
    <Link
      href={`/langganan/status?order_id=${encodeURIComponent(t.orderId)}`}
      className="font-semibold text-nada-700 underline-offset-4 hover:underline"
    >
      Lihat status
      <span className="sr-only"> pesanan {t.orderId}</span>
    </Link>
  );
}

export function RiwayatPembayaran() {
  const { keadaan, muatUlang } = useMuat(getRiwayatPembayaran);

  return (
    <section aria-labelledby="judul-riwayat-pembayaran" className="flex flex-col gap-4">
      <h2 id="judul-riwayat-pembayaran" className="font-serif text-2xl font-semibold text-nada-900">
        Riwayat pembayaran
      </h2>

      {keadaan.status === "memuat" && <Kerangka jumlah={3} tinggi="h-14" label="Memuat riwayat pembayaran" />}
      {keadaan.status === "galat" && (
        <GagalMuat judul="Riwayat pembayaran gagal dimuat" pesan={keadaan.pesan} onMuatUlang={muatUlang} />
      )}
      {keadaan.status === "siap" && keadaan.data.length === 0 && (
        <EmptyState ringkas ikon={ReceiptText} judul="Belum ada pembayaran." />
      )}

      {keadaan.status === "siap" && keadaan.data.length > 0 && (
        <>
          <ul className="flex flex-col gap-3 md:hidden">
            {keadaan.data.map((t) => (
              <li key={t.orderId} className="flex flex-col gap-2 rounded-2xl border border-garis bg-white p-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-tinta">{namaPaket(t.paket)}</p>
                    <p className="font-mono text-xs break-all text-redup">{t.orderId}</p>
                  </div>
                  <BadgeStatusTransaksi status={t.status} />
                </div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                  <dt className="text-redup">Nominal</dt>
                  <dd className="text-right tabular-nums">{formatRupiah(t.nominal)}</dd>
                  <dt className="text-redup">Metode</dt>
                  <dd className="text-right">{t.metode ?? "—"}</dd>
                  <dt className="text-redup">Tanggal</dt>
                  <dd className="text-right">{formatTanggal(t.dibuat, { denganJam: true, ringkas: true })}</dd>
                </dl>
                <TautanStatus t={t} />
              </li>
            ))}
          </ul>

          <div className="hidden overflow-x-auto rounded-2xl border border-garis bg-white md:block">
            <table className="w-full text-sm">
              <thead className="border-b border-garis bg-nada-50/60 text-left text-xs tracking-wide text-redup uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">ID pesanan</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Paket</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Nominal</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Metode</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Tanggal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis">
                {keadaan.data.map((t) => (
                  <tr key={t.orderId}>
                    <td className="px-5 py-3 font-mono text-xs text-tinta">{t.orderId}</td>
                    <td className="px-4 py-3">{namaPaket(t.paket)}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{formatRupiah(t.nominal)}</td>
                    <td className="px-4 py-3">{t.metode ?? "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col items-start gap-1">
                        <BadgeStatusTransaksi status={t.status} />
                        <TautanStatus t={t} />
                      </div>
                    </td>
                    <td className="px-5 py-3 text-redup">
                      {formatTanggal(t.dibuat, { denganJam: true, ringkas: true })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
