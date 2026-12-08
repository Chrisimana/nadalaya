"use client";

import { ChevronRight, History, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import { KhususPremium } from "@/components/akses/KhususPremium";
import { KepalaAplikasi } from "@/components/pengguna/KepalaAplikasi";
import { Alert } from "@/components/ui/Alert";
import { AlertServer, keGalatServer, type GalatServer } from "@/components/ui/AlertServer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DialogKonfirmasi } from "@/components/ui/DialogKonfirmasi";
import { EmptyState } from "@/components/ui/EmptyState";
import { GagalMuat, Kerangka } from "@/components/ui/Memuat";
import { getRiwayatList, hapusRiwayat, hapusSemuaRiwayat } from "@/lib/api";
import { LABEL_JENIS, type ItemRiwayat } from "@/lib/types";
import { useMuat } from "@/lib/useMuat";
import { formatTanggal } from "@/lib/waktu";

type Sasaran = { jenis: "satu"; riwayat: ItemRiwayat } | { jenis: "semua"; jumlah: number };

const tanggalRingkas = (iso: string) => formatTanggal(iso, { denganJam: true, ringkas: true });

// [UC-14] Daftar riwayat beserta hapus per latihan dan hapus semua.
function TabelRiwayat({ dihapus }: { dihapus?: boolean }) {
  const router = useRouter();
  const { keadaan, muatUlang } = useMuat(getRiwayatList);
  // Baris yang sudah terhapus disembunyikan tanpa memuat ulang daftar.
  const [terhapus, setTerhapus] = useState<ReadonlySet<string>>(new Set());
  const [sasaran, setSasaran] = useState<Sasaran | null>(null);
  const [menghapus, setMenghapus] = useState(false);
  const [pesanSukses, setPesanSukses] = useState<string | null>(dihapus ? "Latihan dihapus." : null);
  const [galatServer, setGalatServer] = useState<GalatServer | null>(null);

  const daftar = useMemo(
    () => (keadaan.status === "siap" ? keadaan.data.filter((r) => !terhapus.has(r.id)) : []),
    [keadaan, terhapus],
  );

  async function hapus() {
    if (!sasaran) return;
    setMenghapus(true);
    setGalatServer(null);
    setPesanSukses(null);
    try {
      if (sasaran.jenis === "satu") {
        await hapusRiwayat(sasaran.riwayat.id);
        setTerhapus((lama) => new Set(lama).add(sasaran.riwayat.id));
        setPesanSukses("Latihan dihapus.");
      } else {
        await hapusSemuaRiwayat();
        setTerhapus(new Set(daftar.map((r) => r.id)));
        setPesanSukses("Semua riwayat dihapus.");
      }
    } catch (err) {
      setGalatServer(keGalatServer(err));
    } finally {
      setMenghapus(false);
      setSasaran(null);
    }
  }

  const pemberitahuan = (
    <>
      <AlertServer galat={galatServer} judul="Riwayat gagal dihapus" />
      {pesanSukses && <Alert varian="sukses">{pesanSukses}</Alert>}
    </>
  );

  if (keadaan.status === "memuat") return <Kerangka jumlah={4} tinggi="h-14" />;
  if (keadaan.status === "galat") {
    return <GagalMuat judul="Riwayat gagal dimuat" pesan={keadaan.pesan} onMuatUlang={muatUlang} />;
  }
  if (daftar.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        {pemberitahuan}
        <EmptyState
          ikon={History}
          judul="Belum ada latihan"
          deskripsi="Latihan yang berhasil dianalisis akan tercatat di sini."
          aksi={<Button href="/materi">Ke Daftar Materi</Button>}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {pemberitahuan}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-redup">{daftar.length} latihan</p>
        <Button
          varian="bahaya"
          ukuran="sm"
          ikon={<Trash2 className="size-4" aria-hidden="true" />}
          disabled={menghapus}
          onClick={() => setSasaran({ jenis: "semua", jumlah: daftar.length })}
        >
          Hapus Semua Riwayat
        </Button>
      </div>

      <div className="relative overflow-x-auto rounded-2xl border border-garis bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-garis bg-nada-50/60 text-left text-xs tracking-wide text-redup uppercase">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-5">Materi</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-5">Skor</th>
              <th scope="col" className="hidden px-5 py-3 font-semibold sm:table-cell">Tanggal</th>
              <th scope="col" className="w-12 px-2 py-3"><span className="sr-only">Hapus</span></th>
              <th scope="col" className="hidden w-10 px-3 py-3 sm:table-cell"><span className="sr-only">Detail</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-garis">
            {daftar.map((r) => (
              <tr
                key={r.id}
                onClick={() => router.push(`/riwayat/${r.id}`)}
                className="cursor-pointer transition-colors hover:bg-nada-50/60"
              >
                <td className="px-3 py-3.5 sm:px-5">
                  <Link
                    href={`/riwayat/${r.id}`}
                    className="font-semibold break-words text-tinta hover:text-nada-700"
                  >
                    {r.judulMateri}
                  </Link>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Badge varian="nada">{LABEL_JENIS[r.jenis]}</Badge>
                    <span className="text-xs text-redup sm:hidden">{tanggalRingkas(r.tanggal)}</span>
                  </div>
                </td>
                <td className="px-3 py-3.5 text-right font-serif text-xl font-semibold text-nada-800 tabular-nums sm:px-5">
                  {Math.round(r.skor)}
                </td>
                <td className="hidden px-5 py-3.5 text-redup sm:table-cell">{tanggalRingkas(r.tanggal)}</td>
                <td className="px-2 py-3.5">
                  <button
                    type="button"
                    disabled={menghapus}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSasaran({ jenis: "satu", riwayat: r });
                    }}
                    className="flex size-9 items-center justify-center rounded-lg text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kuningan-400 disabled:cursor-not-allowed disabled:text-red-300"
                    aria-label={`Hapus latihan ${r.judulMateri} tanggal ${tanggalRingkas(r.tanggal)}`}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </td>
                <td className="hidden px-3 py-3.5 text-redup sm:table-cell">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DialogKonfirmasi
        terbuka={sasaran !== null}
        judul={sasaran?.jenis === "semua" ? "Hapus semua riwayat?" : "Hapus latihan ini?"}
        labelKonfirmasi={menghapus ? "Menghapus…" : sasaran?.jenis === "semua" ? "Hapus Semua" : "Hapus"}
        memuat={menghapus}
        onKonfirmasi={hapus}
        onBatal={() => setSasaran(null)}
      >
        {sasaran?.jenis === "satu" && (
          <p>
            Latihan <strong className="text-tinta">{sasaran.riwayat.judulMateri}</strong> pada{" "}
            {formatTanggal(sasaran.riwayat.tanggal, { denganJam: true })} dengan skor{" "}
            {Math.round(sasaran.riwayat.skor)} akan dihapus permanen dan tidak dapat dikembalikan.
          </p>
        )}
        {sasaran?.jenis === "semua" && (
          <p>
            Seluruh {sasaran.jumlah} riwayat latihan Anda akan dihapus permanen, dan grafik progres
            akan dimulai dari awal. Tindakan ini tidak dapat dibatalkan. Kuota harian tidak bertambah.
          </p>
        )}
      </DialogKonfirmasi>
    </div>
  );
}

export function RiwayatLatihan({ dihapus }: { dihapus?: boolean }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-10 sm:px-6">
      <KepalaAplikasi
        judul="Riwayat latihan"
        deskripsi="Lihat kembali materi, skor, dan tanggal setiap latihan yang berhasil dianalisis."
      />
      <KhususPremium>
        <TabelRiwayat dihapus={dihapus} />
      </KhususPremium>
    </div>
  );
}
