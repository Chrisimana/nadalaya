import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { pengingatMasaAktif } from "@/lib/statusPaket";
import type { StatusPaket } from "@/lib/types";

export const JANGKAR_PILIH_PAKET = "pilih-paket";

export function BannerMasaAktif({ info }: { info: { statusPaket: StatusPaket; tanggalBerakhir: string | null } }) {
  const pengingat = pengingatMasaAktif(info);
  if (!pengingat) return null;
  return (
    <Alert
      varian="peringatan"
      judul="Masa aktif paket hampir habis"
      aksi={
        <Button href={`/langganan#${JANGKAR_PILIH_PAKET}`} varian="garis" ukuran="sm">
          {pengingat.tombol}
        </Button>
      }
    >
      {pengingat.pesan}
    </Alert>
  );
}
