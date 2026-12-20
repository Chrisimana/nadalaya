<p align="center">
  <img src="public/nadalaya-logo.svg" alt="Logo Nadalaya" width="96" height="96">
</p>

<h1 align="center">Nadalaya</h1>

<p align="center">
  <img src="https://img.shields.io/badge/status-dalam%20pengembangan-orange" alt="Status: dalam pengembangan">
  <img src="https://img.shields.io/badge/tes%20unit-173%20lolos-brightgreen?logo=vitest&logoColor=white" alt="Tes unit: 173 lolos">
  <img src="https://img.shields.io/badge/tes%20e2e-17%20lolos-brightgreen" alt="Tes e2e: 17 lolos">
  <img src="https://img.shields.io/badge/audit%20keamanan-14%20diperbaiki-blue" alt="Audit keamanan: 14 diperbaiki">
  <img src="https://img.shields.io/badge/bahasa-Indonesia-red" alt="Bahasa: Indonesia">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Supabase-Auth%20%7C%20PostgreSQL-3FCF8E?logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/TensorFlow.js-CREPE-FF6F00?logo=tensorflow&logoColor=white" alt="TensorFlow.js CREPE">
  <img src="https://img.shields.io/badge/Tone.js-15-6B46C1" alt="Tone.js 15">
  <img src="https://img.shields.io/badge/VexFlow-5-4B5563" alt="VexFlow 5">
  <img src="https://img.shields.io/badge/Node.js-24.22.1-5FA04E?logo=nodedotjs&logoColor=white" alt="Node.js 24.22.1">
  <img src="https://img.shields.io/badge/Docker-siap-2496ED?logo=docker&logoColor=white" alt="Docker siap">
</p>

<p align="center">Website latihan vokal solfeggio dengan analisis nada otomatis untuk persiapan tes keterampilan musik.</p>

## Fitur Utama

- **Latihan per materi:** tangga nada, interval, dan melodi pendek.
- **Acuan MIDI dan notasi balok:** dengarkan acuan sambil membaca notasi.
- **Rekam suara di browser:** maksimal 60 detik, bisa didengar ulang dan direkam ulang.
- **Analisis nada otomatis:** memakai CREPE + DTW.
- **Hasil latihan:** skor 0–100, grafik nada nyanyian dibandingkan acuan, dan daftar nada yang meleset.
- **Paket Gratis:** kuota 3 analisis per hari.
- **Paket Premium:** membuka seluruh materi, riwayat latihan, dan grafik progres.
- **Langganan:** riwayat pembayaran (20 transaksi terbaru) dan pengingat di Dashboard serta Langganan bila masa aktif Premium atau Uji Coba Premium tinggal 7 hari atau kurang.
- **Admin:** laporan transaksi dapat diekspor ke CSV (UTF-8 dengan BOM, pemisah titik koma) sesuai filter aktif.
- **Halaman publik:** Beranda, Harga, Tentang, Glosarium (`/glosarium`, dengan pencarian dan navigasi A–Z), Kebijakan Privasi, serta Syarat & Ketentuan. Tersedia `sitemap.xml`, `robots.txt`, dan gambar pratinjau tautan (Open Graph) yang memakai `NEXT_PUBLIC_SITE_URL`.

Belum familier dengan istilah musik seperti tangga nada, interval, oktaf, atau cent? Buka halaman `/glosarium` di situs, atau lihat [docs/GLOSARIUM.md](docs/GLOSARIUM.md) untuk penjelasan yang lebih panjang.

## Fitur AI

| Komponen | Fungsi |
|---|---|
| **CREPE** | Model *deep learning* (CNN) untuk mendeteksi nada dari rekaman suara. Berjalan langsung di browser dengan TensorFlow.js, sehingga **rekaman tidak pernah diunggah ke server**. Yang disimpan hanya hasil analisis. |
| **DTW** (*Dynamic Time Warping*) | Menyelaraskan nada nyanyian dengan nada acuan, sehingga tetap akurat walaupun tempo pengguna berbeda atau pengguna bernyanyi pada oktaf lain. Bagian rekaman di luar materi diabaikan. |

## Teknologi

| Bagian | Teknologi |
|---|---|
| Framework | Next.js (App Router, TypeScript) |
| Tampilan | Tailwind CSS |
| Back-end | Supabase (Auth, PostgreSQL dengan Row Level Security, Storage) |
| Analisis nada | TensorFlow.js (CREPE) |
| Audio dan MIDI | Tone.js, @tonejs/midi |
| Notasi dan grafik | VexFlow, Chart.js |

## Cara Menjalankan

**Prasyarat:** Node.js 24.22.1 atau lebih baru (lihat `.nvmrc`), serta proyek Supabase.

1. Pasang dependensi:

   ```bash
   npm install
   ```

2. Buat berkas `.env.local` di root proyek. Isi nilai Supabase dari dashboard Supabase, menu **Project Settings → API Keys**, dan nilai Midtrans dari dashboard Midtrans, menu **Settings → Access Keys** (gunakan kunci Sandbox selama pengujian):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
   SUPABASE_SECRET_KEY=
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   MIDTRANS_SERVER_KEY=
   MIDTRANS_SIGNATURE_SECRET_KEY=
   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=
   MIDTRANS_IS_PRODUCTION=false
   ```

   `SUPABASE_SECRET_KEY`, `MIDTRANS_SERVER_KEY`, dan `MIDTRANS_SIGNATURE_SECRET_KEY` hanya dipakai di server. Jangan dibagikan.

   `MIDTRANS_SIGNATURE_SECRET_KEY` dipakai untuk memverifikasi notifikasi pembayaran. Sejak 28 Oktober 2026, Midtrans menandatangani notifikasi dengan Signature Secret Key, bukan Server Key. `MIDTRANS_IS_PRODUCTION=true` memakai server production Midtrans (`app.midtrans.com`, `api.midtrans.com`); selain itu sandbox (`app.sandbox.midtrans.com`, `api.sandbox.midtrans.com`).

   `NEXT_PUBLIC_SITE_URL` adalah alamat situs untuk tautan di email. Saat `npm run dev`, nilai bawaannya `http://localhost:3000`. Di produksi (`npm start`, Docker, Netlify) variabel ini **wajib** diisi; tanpa itu server menolak berjalan.

3. Di Supabase **SQL Editor**, jalankan berurutan: `supabase/schema.sql`, `supabase/seed.sql`, `supabase/migrasi-01-uji-coba.sql`, `supabase/migrasi-02-keamanan-sesi.sql`, `supabase/migrasi-03-jadwal-dan-hak.sql`, `supabase/migrasi-04-bucket-midi.sql`, `supabase/migrasi-05-pembatas.sql`, `supabase/migrasi-06-pembayaran.sql`, `supabase/migrasi-07-hapus-riwayat.sql`, `supabase/migrasi-08-batas-bayar.sql`, lalu `supabase/migrasi-09-keep-alive.sql`. Migrasi 03 mengaktifkan ekstensi `pg_cron` dan menjadwalkan pembaruan paket kedaluwarsa setiap pukul 00.00 WIB. Migrasi 05 menyimpan catatan pembatas percobaan (masuk, daftar, lupa kata sandi, kirim ulang verifikasi, sesi analisis) di database agar berlaku di semua instance server, dan menghapus catatan lama setiap jam. Bila migrasi 05 belum dijalankan, aplikasi tetap berjalan dengan pembatas di memori dan mencatat peringatan di log. Migrasi 06 menambahkan fungsi `proses_pembayaran` yang mengaktifkan atau memperpanjang Premium secara atomik setelah notifikasi Midtrans terverifikasi, serta menjadwalkan pesanan yang tidak dibayar menjadi kedaluwarsa. Tanpa migrasi 06, pembayaran tidak dapat mengaktifkan paket. Migrasi 07 menambahkan fungsi `hapus_riwayat` agar pengguna dapat menghapus riwayat latihannya lewat server. Migrasi 08 menyesuaikan jadwal kedaluwarsa dengan batas bayar Midtrans 1 jam: setiap 15 menit, pesanan yang masih tertunda lebih dari 2 jam menjadi kedaluwarsa. Migrasi 09 menambahkan fungsi `ping_keep_alive` untuk workflow keep-alive (lihat [Supabase Keep-Alive](#supabase-keep-alive)).

4. Buka **Storage** dan pastikan ada bucket privat bernama `midi`. Bucket ini dibuat oleh `schema.sql`; jika belum ada, buat secara manual. Unggah kelima berkas dari `scripts/midi/` langsung ke bucket tersebut, bukan ke dalam folder.

5. Buka **Authentication → URL Configuration**, lalu isi:
   - Site URL: `http://localhost:3000`
   - Redirect URL: `http://localhost:3000/auth/konfirmasi`

   Tanpa pengaturan ini, tautan verifikasi email dan atur ulang kata sandi tidak berfungsi.

6. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

7. Buka <http://localhost:3000>.

8. Untuk akun admin: daftar seperti biasa, lalu jalankan di SQL Editor:

   ```sql
   update public.users set peran = 'admin' where email = 'email-admin@contoh.com';
   ```

> Mikrofon hanya dapat dipakai di `localhost` atau situs HTTPS.

| Perintah | Kegunaan |
|---|---|
| `npm run build` | Build produksi |
| `npm run lint` | Pemeriksaan kode |
| `npm test` | Uji analisis nada tanpa mikrofon |
| `npm run buat-midi` | Membuat ulang berkas MIDI contoh |
| `npm run salin-font` | Menyalin font notasi VexFlow ke `public/fonts/vexflow` (setelah memperbarui paket vexflow) |

## Menjalankan dengan Docker

**Prasyarat:** Docker Desktop yang sedang berjalan, serta langkah 2–5 di atas sudah dilakukan.

1. Pastikan `.env.local` berisi variabel di atas.
2. Bangun dan jalankan:

   ```bash
   docker compose up --build
   ```

3. Buka <http://localhost:3000>.
4. Untuk berhenti:

   ```bash
   docker compose down
   ```

Variabel `NEXT_PUBLIC_*` dibaca dari `.env.local` saat build; bila `NEXT_PUBLIC_SITE_URL` kosong, Docker Compose memakai `http://localhost:3000`. Seluruh isi `.env.local` diberikan ke container saat berjalan dan tidak pernah masuk ke image.

## Deploy Netlify

Netlify mendeteksi Next.js secara otomatis dan memakai versi Node.js dari `.nvmrc` (24.22.1). Berkas `netlify.toml` hanya berisi header keamanan untuk berkas statis di `/models` dan `/fonts`, karena header dari `next.config.ts` tidak diterapkan Netlify pada berkas statis. Docker tetap dipakai untuk lingkungan lokal.

1. Jalankan semua berkas SQL di langkah 3 di atas, termasuk `supabase/migrasi-05-pembatas.sql` dan `supabase/migrasi-06-pembayaran.sql`. Server Netlify berjalan di banyak instance, jadi pembatas percobaan hanya efektif setelah migrasi 05 dijalankan.
2. Di Netlify, pilih **Add new project → Import an existing project**, lalu hubungkan repo ini. Biarkan perintah build (`npm run build`) dan folder publikasi sesuai deteksi otomatis Netlify.
3. Buka **Project configuration → Environment variables**, lalu isi:

   | Variabel | Nilai | Keterangan |
   |---|---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase | Ditanam ke kode saat build |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key Supabase | Ditanam ke kode saat build |
   | `NEXT_PUBLIC_SITE_URL` | Alamat situs, misalnya `https://nadalaya-app.netlify.app` | **Wajib**; dipakai untuk tautan email, pemeriksaan `Origin`, dan HSTS. Tanpa garis miring di akhir. |
   | `SUPABASE_SECRET_KEY` | Secret key Supabase | Hanya untuk server. Batasi cakupannya ke **Functions** dan jangan ditandai untuk build. |
   | `MIDTRANS_SERVER_KEY` | Server Key Midtrans | Hanya untuk server (cakupan **Functions**). Dipakai untuk Snap API dan Get Status API. |
   | `MIDTRANS_SIGNATURE_SECRET_KEY` | Signature Secret Key Midtrans | Hanya untuk server (cakupan **Functions**). Dipakai untuk memverifikasi notifikasi. |
   | `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY` | Client Key Midtrans | Ditanam ke kode saat build; dipakai `snap.js` |
   | `MIDTRANS_IS_PRODUCTION` | `false` (sandbox) atau `true` | Dibaca saat build dan saat berjalan, jadi beri cakupan **Builds** dan **Functions** |

   Semua variabel harus diisi sebelum build pertama, karena nilai `NEXT_PUBLIC_*` ditanam saat build. Bila nilainya diubah, jalankan ulang deploy.
4. Di Supabase, buka **Authentication → URL Configuration**:
   - Site URL: alamat situs Netlify, misalnya `https://nadalaya-app.netlify.app`
   - Redirect URL: `https://nadalaya-app.netlify.app/auth/konfirmasi`

   Biarkan juga alamat `http://localhost:3000` di daftar Redirect URL agar pengembangan lokal tetap berfungsi.
5. Di dashboard Midtrans (sandbox atau production sesuai `MIDTRANS_IS_PRODUCTION`), buka **Settings → Payment → Notification URL**, lalu isi **Payment Notification URL** dengan `https://nadalaya-app.netlify.app/api/pembayaran/notifikasi`. Paket hanya aktif setelah notifikasi ini diterima dan diverifikasi. Metode yang tampil di pop-up pembayaran mengikuti metode yang aktif di dashboard Midtrans, termasuk metode yang diaktifkan kemudian.
6. Setelah deploy, periksa:
   - Header keamanan muncul di beranda dan aset (`curl -I https://nadalaya-app.netlify.app/` dan `/models/crepe/model.json`): `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`.
   - Membuka `/dashboard` tanpa masuk dialihkan ke `/masuk`.
   - Analisis pertama berhasil (model CREPE dan font notasi termuat dari `/models` dan `/fonts`).

> Deploy preview Netlify memakai alamat lain (`deploy-preview-…--nadalaya-app.netlify.app`). Pemeriksaan `Origin` menolak formulir dari alamat yang tidak sama dengan `NEXT_PUBLIC_SITE_URL`, jadi masuk dan daftar hanya berfungsi di alamat produksi.

## Supabase Keep-Alive

Proyek Supabase paket gratis dijeda bila tidak ada aktivitas selama beberapa hari. Workflow [.github/workflows/supabase-keep-alive.yml](.github/workflows/supabase-keep-alive.yml) memanggil fungsi `ping_keep_alive` (migrasi 09) setiap 3 hari pukul 02.17 UTC. Fungsi ini hanya mengembalikan jumlah materi aktif, dan jumlahnya tampil di log job. Bila Supabase tidak merespons atau proyek sudah dijeda, job gagal dan GitHub mengirim email pemberitahuan.

1. Jalankan `supabase/migrasi-09-keep-alive.sql` di Supabase **SQL Editor**.
2. Di GitHub, buka **Settings → Secrets and variables → Actions → New repository secret**, lalu tambahkan:
   - `SUPABASE_URL`: URL proyek, sama dengan `NEXT_PUBLIC_SUPABASE_URL`.
   - `SUPABASE_PUBLISHABLE_KEY`: publishable key, sama dengan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Jangan memakai secret key.
3. Untuk menjalankan manual, buka tab **Actions → Supabase keep-alive → Run workflow**.

GitHub menonaktifkan workflow terjadwal setelah 60 hari tanpa aktivitas di repo. Bila itu terjadi, aktifkan kembali dari tab **Actions** atau buat commit baru.

## Struktur Folder

```
app/            Halaman (publik, auth, pengguna, admin) dan API route
components/     Komponen antarmuka
lib/api/        Pemanggilan API dari sisi klien
lib/audio/      Perekam, acuan MIDI, notasi, CREPE, DTW, dan skor
lib/server/     Logika khusus server: sesi, paket, kuota, hak akses
supabase/       schema.sql, seed.sql, dan berkas migrasi
scripts/        Pembuat berkas MIDI contoh dan hasilnya (scripts/midi/)
public/models/  Model CREPE untuk TensorFlow.js
tests/          Uji otomatis analisis nada
docs/           Dokumen: agentic SDLC, audit keamanan, rencana uji, spesifikasi
```

## Agentic SDLC

Nadalaya dikembangkan dengan bantuan AI agent: pengembang memutuskan dan menguji, sedangkan agent melaksanakan dan meninjau.

- [docs/AGENTIC-SDLC.md](docs/AGENTIC-SDLC.md): peran setiap aktor, alur per tahap SDLC, cara verifikasi, dan jejak artefak.
- [AGENTS.md](AGENTS.md): panduan kerja untuk AI agent di repo ini.

## Lisensi Pihak Ketiga

Font notasi di `public/fonts/vexflow/` (Bravura dan Academico, © Steinberg Media Technologies GmbH) berlisensi **SIL Open Font License 1.1**. Teks lisensinya ada di folder yang sama (`LICENSE-Bravura.txt`, `LICENSE-Academico.txt`) dan wajib ikut disertakan bila font didistribusikan ulang.

## Progres Fitur

| No | Fitur | Status |
|---|---|---|
| 1 | Mendaftar Akun | Berfungsi |
| 2 | Masuk ke Sistem | Berfungsi |
| 3 | Mengatur Ulang Kata Sandi | Berfungsi |
| 4 | Keluar dari Sistem | Berfungsi |
| 5 | Mengubah Profil | Berfungsi |
| 6 | Melihat Daftar Materi | Berfungsi |
| 7 | Menyaring Materi | Berfungsi |
| 8 | Memilih Materi Latihan | Berfungsi |
| 9 | Memeriksa Hak Akses dan Kuota | Berfungsi |
| 10 | Memutar Acuan MIDI dan Notasi | Berfungsi |
| 11 | Merekam Suara | Berfungsi |
| 12 | Menganalisis Akurasi Nada | Berfungsi |
| 13 | Menampilkan Skor dan Grafik Nada | Berfungsi |
| 14 | Melihat Riwayat Latihan | Berfungsi |
| 15 | Melihat Grafik Progres | Berfungsi |
| 16 | Mengaktifkan Uji Coba Premium | Berfungsi |
| 17 | Membeli Paket Langganan | Berfungsi (Midtrans sandbox) |
| 18 | Memproses Pembayaran | Berfungsi (Midtrans sandbox) |
| 19 | Mengaktifkan Langganan | Berfungsi (Midtrans sandbox) |
| 20 | Melihat Data Materi (admin) | Berfungsi |
| 21 | Menambahkan Data Materi | Berfungsi |
| 22 | Mengubah Data Materi | Berfungsi |
| 23 | Menghapus Data Materi | Berfungsi |
| 24 | Melihat Data Pengguna | Berfungsi |
| 25 | Menonaktifkan Akun Pengguna | Berfungsi |
| 26 | Melihat Statistik Latihan | Berfungsi |
| 27 | Melihat Laporan Transaksi | Berfungsi |

**Ringkasan:** 27 dari 27 fitur berfungsi (**100%**). Pembayaran (pembelian, pemrosesan notifikasi, dan aktivasi langganan) memakai Midtrans Snap mode sandbox dan sudah diuji menyeluruh di sandbox; peralihan ke mode production menunggu akun Midtrans production.

## Rencana Berikutnya

1. Beralih ke Midtrans mode production
2. Penyempurnaan grafik progres
