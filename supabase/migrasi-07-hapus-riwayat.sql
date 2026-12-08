-- Migrasi 07: pengguna dapat menghapus riwayat latihannya sendiri, hanya lewat server
-- (fungsi hapus_riwayat), agar pembatas percobaan di server tidak dapat dilewati.
-- Jalankan setelah migrasi-06-pembayaran.sql (aman dijalankan ulang).

-- Pengguna tidak boleh menghapus langsung dari browser. Baris ini juga membersihkan hak
-- dan policy DELETE dari versi awal berkas ini bila sempat dijalankan.
revoke delete on public.riwayat_latihan from authenticated;
drop policy if exists "Pengguna menghapus riwayat sendiri" on public.riwayat_latihan;

-- Menghapus satu riwayat (p_riwayat diisi) atau semua riwayat (p_riwayat null) milik p_user.
-- Baris sesi_analisis tidak disentuh sehingga kuota harian tidak bertambah.
-- Mengembalikan jumlah baris yang terhapus.
create or replace function public.hapus_riwayat(p_user uuid, p_riwayat uuid default null)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_jumlah integer;
begin
  if p_user is null then
    raise exception 'pengguna_tidak_ditemukan';
  end if;

  delete from public.riwayat_latihan
   where user_id = p_user
     and (p_riwayat is null or id = p_riwayat);
  get diagnostics v_jumlah = row_count;
  return v_jumlah;
end;
$$;

revoke execute on function public.hapus_riwayat(uuid, uuid) from public, anon, authenticated;
grant execute on function public.hapus_riwayat(uuid, uuid) to service_role;
