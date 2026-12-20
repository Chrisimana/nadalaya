import { Badge } from "@/components/ui/Badge";
import { LABEL_STATUS_TRANSAKSI, type StatusTransaksi } from "@/lib/types";

const VARIAN_STATUS = {
  berhasil: "sukses",
  tertunda: "kuningan",
  gagal: "galat",
  kedaluwarsa: "netral",
} as const;

export function BadgeStatusTransaksi({ status }: { status: StatusTransaksi }) {
  return <Badge varian={VARIAN_STATUS[status]}>{LABEL_STATUS_TRANSAKSI[status]}</Badge>;
}
