-- Migrasi 09: fungsi keep-alive untuk GitHub Actions (.github/workflows/supabase-keep-alive.yml).
-- Dipanggil berkala lewat REST dengan publishable key agar proyek Supabase tidak dijeda karena
-- tidak ada aktivitas. Hanya mengembalikan jumlah materi aktif, tanpa data lain.
-- Aman dijalankan ulang.

create or replace function public.ping_keep_alive()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer from public.materi_latihan where is_aktif;
$$;

comment on function public.ping_keep_alive() is
  'Keep-alive GitHub Actions: jumlah materi aktif saja. Satu-satunya fungsi yang boleh dieksekusi anon.';

-- Supabase memberi hak eksekusi bawaan ke anon dan authenticated untuk fungsi baru,
-- jadi semuanya dicabut dulu, lalu hanya anon yang diberi hak.
revoke execute on function public.ping_keep_alive() from public, anon, authenticated;
grant execute on function public.ping_keep_alive() to anon;
