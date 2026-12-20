-- Migrasi 08: batas bayar Midtrans 60 menit (lib/midtrans.ts, BATAS_BAYAR_MENIT).
-- Jalankan setelah migrasi-07-hapus-riwayat.sql (aman dijalankan ulang).
-- Pesanan yang tidak pernah dibayar (mis. pop-up ditutup sebelum memilih metode) tidak mendapat
-- notifikasi dari Midtrans. Setiap 15 menit, pesanan yang masih tertunda lebih dari 2 jam ditandai
-- kedaluwarsa. Selisih dari batas bayar memberi waktu bagi notifikasi terakhir dari Midtrans.
create extension if not exists pg_cron with schema pg_catalog;

select cron.unschedule(jobid)
  from cron.job
 where jobname = 'kedaluwarsakan-pesanan';

select cron.schedule(
  'kedaluwarsakan-pesanan',
  '*/15 * * * *',
  $$ update public.transaksi set status = 'kedaluwarsa'
      where status = 'tertunda' and created_at < now() - interval '2 hours'; $$
);
