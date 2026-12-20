export type PotonganTeks = { teks: string; tebal: boolean; tautan?: string };

const ALAMAT_SITUS = "https://nadalaya-app.netlify.app";
const POLA_SITUS = /https:\/\/nadalaya-app\.netlify\.app(\/[\w\-/#?=&.]*)?/g;

/** Memecah teks menjadi potongan biasa dan tebal (**...**). Tanda ** tanpa pasangan ditampilkan apa adanya. */
export function pecahTebal(teks: string): { teks: string; tebal: boolean }[] {
  const bagian = teks.split("**");
  // Jumlah bagian genap berarti ada satu ** tanpa pasangan di akhir.
  if (bagian.length % 2 === 0) {
    const sisa = bagian.splice(-2);
    bagian.push(sisa.join("**"));
  }
  return bagian
    .map((isi, i) => ({ teks: isi, tebal: i % 2 === 1 }))
    .filter((p) => p.teks !== "");
}

/** Alamat situs Nadalaya menjadi tautan relatif, mis. https://nadalaya-app.netlify.app/glosarium → /glosarium. */
function pecahTautan(potongan: { teks: string; tebal: boolean }): PotonganTeks[] {
  const hasil: PotonganTeks[] = [];
  let awal = 0;
  for (const cocok of potongan.teks.matchAll(POLA_SITUS)) {
    // Titik di akhir adalah tanda baca kalimat, bukan bagian alamat.
    const teksTautan = cocok[0].replace(/\.+$/, "");
    const jalur = teksTautan.slice(ALAMAT_SITUS.length) || "/";
    if (cocok.index > awal) hasil.push({ teks: potongan.teks.slice(awal, cocok.index), tebal: potongan.tebal });
    hasil.push({ teks: teksTautan, tebal: potongan.tebal, tautan: jalur });
    awal = cocok.index + teksTautan.length;
  }
  if (awal < potongan.teks.length) hasil.push({ teks: potongan.teks.slice(awal), tebal: potongan.tebal });
  return hasil;
}

export function uraiTeksPanduan(teks: string): PotonganTeks[] {
  return pecahTebal(teks).flatMap(pecahTautan);
}
