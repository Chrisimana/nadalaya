import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { TAUTAN_PUBLIK } from "@/lib/navigasi";

export default function LayoutPublik({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar
        tautan={TAUTAN_PUBLIK}
        aksi={
          <>
            <Button href="/masuk" prefetch={false} varian="hantu" ukuran="sm">
              Masuk
            </Button>
            <Button href="/daftar" prefetch={false} ukuran="sm">
              Daftar
            </Button>
          </>
        }
        aksiPonsel={
          <>
            <Button href="/masuk" prefetch={false} varian="garis" lebarPenuh>
              Masuk
            </Button>
            <Button href="/daftar" prefetch={false} lebarPenuh>
              Daftar
            </Button>
          </>
        }
      />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}
