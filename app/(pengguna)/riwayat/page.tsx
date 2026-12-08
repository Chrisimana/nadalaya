import type { Metadata } from "next";
import { Suspense } from "react";
import { RiwayatLatihan } from "@/components/riwayat/RiwayatLatihan";

export const metadata: Metadata = { title: "Riwayat Latihan" };

export default function HalamanRiwayat({ searchParams }: PageProps<"/riwayat">) {
  return (
    <Suspense fallback={<RiwayatLatihan />}>
      {searchParams.then((sp) => (
        <RiwayatLatihan key={sp.dihapus === "1" ? "dihapus" : "biasa"} dihapus={sp.dihapus === "1"} />
      ))}
    </Suspense>
  );
}
