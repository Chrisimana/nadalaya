/** Halaman publik yang masuk sitemap dan boleh dirayapi mesin pencari. */
export const HALAMAN_PUBLIK = ["/", "/harga", "/tentang", "/glosarium", "/panduan", "/kebijakan-privasi", "/syarat-ketentuan"];

/** Halaman yang perlu masuk, admin, dan API; dilarang di robots.txt. */
export const HALAMAN_TERLARANG = [
  "/admin",
  "/api",
  "/dashboard",
  "/materi",
  "/latihan",
  "/riwayat",
  "/progres",
  "/langganan",
  "/profil",
];
