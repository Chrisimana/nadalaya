import { namaPaket } from "@/lib/paket";
import { LABEL_STATUS_TRANSAKSI, type TransaksiAdmin } from "@/lib/types";

const BOM = "\uFEFF";
const PEMISAH = ";";
const AWALAN_RUMUS = /^[=+\-@\t\r]/;

/** Satu sel CSV: teks yang bisa dibaca sebagai rumus diberi awalan ', lalu dikutip bila perlu. */
export function selCsv(nilai: string | number | null | undefined): string {
  if (nilai === null || nilai === undefined) return "";
  if (typeof nilai === "number") return Number.isFinite(nilai) ? String(nilai) : "";
  const aman = AWALAN_RUMUS.test(nilai) ? `'${nilai}` : nilai;
  return /[;"\r\n]/.test(aman) ? `"${aman.replace(/"/g, '""')}"` : aman;
}

/** CSV untuk Excel berbahasa Indonesia: UTF-8 dengan BOM, pemisah titik koma, baris CRLF. */
export function buatCsv(baris: (string | number | null | undefined)[][]): string {
  return BOM + baris.map((b) => b.map(selCsv).join(PEMISAH)).join("\r\n") + "\r\n";
}

/** "2026-12-20 17:10" dalam WIB, agar dikenali Excel sebagai tanggal. */
export function waktuWibCsv(iso: string | null): string {
  if (!iso) return "";
  const wib = new Date(new Date(iso).getTime() + 7 * 60 * 60 * 1000);
  if (Number.isNaN(wib.getTime())) return "";
  return wib.toISOString().slice(0, 16).replace("T", " ");
}

const KEPALA_TRANSAKSI = [
  "ID pesanan",
  "Nama pengguna",
  "Email",
  "Paket",
  "Nominal",
  "Metode",
  "Status",
  "Tanggal pesanan (WIB)",
  "Tanggal dibayar (WIB)",
];

export function csvTransaksi(transaksi: TransaksiAdmin[]): string {
  return buatCsv([
    KEPALA_TRANSAKSI,
    ...transaksi.map((t) => [
      t.orderId,
      t.namaPengguna,
      t.emailPengguna,
      namaPaket(t.paket),
      t.nominal,
      t.metode,
      LABEL_STATUS_TRANSAKSI[t.status],
      waktuWibCsv(t.dibuat),
      waktuWibCsv(t.dibayar),
    ]),
  ]);
}

export function namaBerkasTransaksi(tanggalWib: string) {
  return `transaksi-nadalaya-${tanggalWib}.csv`;
}
