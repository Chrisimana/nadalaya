"use client";

import { RotateCcw, SearchX, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { KhususPremium } from "@/components/akses/KhususPremium";
import { RingkasanHasil } from "@/components/latihan/hasil/RingkasanHasil";
import { KepalaAplikasi } from "@/components/pengguna/KepalaAplikasi";
import { AlertServer, keGalatServer, type GalatServer } from "@/components/ui/AlertServer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DialogKonfirmasi } from "@/components/ui/DialogKonfirmasi";
import { EmptyState } from "@/components/ui/EmptyState";
import { GagalMuat, Kerangka } from "@/components/ui/Memuat";
import { getRiwayatById, hapusRiwayat } from "@/lib/api";
import { LABEL_JENIS } from "@/lib/types";
import { useMuat } from "@/lib/useMuat";
import { formatTanggal } from "@/lib/waktu";

function IsiDetail({ id }: { id: string }) {
  const router = useRouter();
  const ambil = useCallback(() => getRiwayatById(id), [id]);
  const { keadaan, muatUlang } = useMuat(ambil);
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [menghapus, setMenghapus] = useState(false);
  const [galatServer, setGalatServer] = useState<GalatServer | null>(null);

  // [UC-14] Hapus latihan ini lalu kembali ke daftar riwayat.
  async function hapus() {
    setMenghapus(true);
    setGalatServer(null);
    try {
      await hapusRiwayat(id);
      router.replace("/riwayat?dihapus=1");
    } catch (err) {
      setGalatServer(keGalatServer(err));
    } finally {
      // Halaman tetap tersimpan (cacheComponents), jadi dialog ditutup agar tidak terbuka lagi.
      setMenghapus(false);
      setKonfirmasi(false);
    }
  }

  if (keadaan.status === "memuat") return <Kerangka jumlah={3} tinggi="h-40" />;
  if (keadaan.status === "galat") {
    return <GagalMuat judul="Detail riwayat gagal dimuat" pesan={keadaan.pesan} onMuatUlang={muatUlang} />;
  }
  if (!keadaan.data) {
    return (
      <EmptyState
        ikon={SearchX}
        judul="Riwayat tidak ditemukan"
        deskripsi="Riwayat latihan ini tidak tersedia atau bukan milik akun Anda."
        aksi={<Button href="/riwayat">Kembali ke Riwayat</Button>}
      />
    );
  }

  const r = keadaan.data;
  return (
    <Card className="flex flex-col gap-7">
      <AlertServer galat={galatServer} judul="Riwayat gagal dihapus" />
      <div className="flex flex-col gap-3 border-b border-garis pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-bold text-tinta">{r.judulMateri}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-redup">
            <Badge varian="nada">{LABEL_JENIS[r.jenis]}</Badge>
            {formatTanggal(r.tanggal, { denganJam: true })}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            href={`/latihan/${r.materiId}`}
            varian="garis"
            ikon={<RotateCcw className="size-4" aria-hidden="true" />}
          >
            Latih Lagi
          </Button>
          <Button
            varian="bahaya"
            ikon={<Trash2 className="size-4" aria-hidden="true" />}
            disabled={menghapus}
            onClick={() => setKonfirmasi(true)}
          >
            Hapus Latihan Ini
          </Button>
        </div>
      </div>
      <RingkasanHasil hasil={r.hasil} />

      <DialogKonfirmasi
        terbuka={konfirmasi}
        judul="Hapus latihan ini?"
        labelKonfirmasi={menghapus ? "Menghapus…" : "Hapus"}
        memuat={menghapus}
        onKonfirmasi={hapus}
        onBatal={() => setKonfirmasi(false)}
      >
        <p>
          Latihan <strong className="text-tinta">{r.judulMateri}</strong> pada{" "}
          {formatTanggal(r.tanggal, { denganJam: true })} dengan skor {Math.round(r.skor)} akan
          dihapus permanen dan tidak dapat dikembalikan.
        </p>
      </DialogKonfirmasi>
    </Card>
  );
}

export function DetailRiwayat({ id }: { id: string }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-10 sm:px-6">
      <KepalaAplikasi
        judul="Detail latihan"
        kembali={{ href: "/riwayat", label: "Riwayat Latihan" }}
      />
      <KhususPremium>
        <IsiDetail id={id} />
      </KhususPremium>
    </div>
  );
}
