"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Tombol melayang yang muncul setelah halaman digulir lebih dari satu layar. */
export function TombolKeAtas() {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const periksa = () => setTampil(window.scrollY > window.innerHeight);
    periksa();
    window.addEventListener("scroll", periksa, { passive: true });
    window.addEventListener("resize", periksa);
    return () => {
      window.removeEventListener("scroll", periksa);
      window.removeEventListener("resize", periksa);
    };
  }, []);

  if (!tampil) return null;

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed right-4 bottom-4 z-30 flex size-11 items-center justify-center rounded-full border border-garis bg-white text-nada-800 shadow-md transition-colors hover:bg-nada-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kuningan-400 sm:right-6 sm:bottom-6"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
