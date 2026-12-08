import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { GalatRute } from "@/lib/galatRute";
import {
  hasilHapusRiwayat,
  PESAN_GAGAL_HAPUS_RIWAYAT,
  PESAN_RIWAYAT_TIDAK_DITEMUKAN,
} from "@/lib/hapusRiwayat";
import { PEMBATAS } from "@/lib/pembatas";
import { wajibAsalSama } from "@/lib/permintaan";

function galatDari(fn: () => unknown) {
  try {
    fn();
  } catch (err) {
    return err as GalatRute;
  }
  throw new Error("seharusnya gagal");
}

afterEach(() => vi.restoreAllMocks());

describe("hasilHapusRiwayat", () => {
  it("hapus satu yang berhasil mengembalikan terhapus: 1", () => {
    expect(hasilHapusRiwayat({ data: 1, error: null }, { satu: true })).toEqual({ terhapus: 1 });
  });

  it("riwayat tidak ada atau milik orang lain: 404 dengan pesan yang sama", () => {
    const galat = galatDari(() => hasilHapusRiwayat({ data: 0, error: null }, { satu: true }));
    expect(galat.status).toBe(404);
    expect(galat.message).toBe(PESAN_RIWAYAT_TIDAK_DITEMUKAN);
    expect(galat.kode).toBe("riwayat_tidak_ditemukan");
  });

  it("hapus semua mengembalikan jumlah baris, termasuk 0 bila kosong", () => {
    expect(hasilHapusRiwayat({ data: 7, error: null }, { satu: false })).toEqual({ terhapus: 7 });
    expect(hasilHapusRiwayat({ data: 0, error: null }, { satu: false })).toEqual({ terhapus: 0 });
  });

  it("galat basis data dicatat, pengguna hanya menerima pesan umum", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const galat = galatDari(() =>
      hasilHapusRiwayat({ data: null, error: { code: "42501", message: "permission denied for function hapus_riwayat" } }, { satu: false }),
    );
    expect(galat.status).toBe(500);
    expect(galat.message).toBe(PESAN_GAGAL_HAPUS_RIWAYAT);
    expect(galat.message).not.toContain("permission");
    expect(String(log.mock.calls[0][1])).toContain("42501");
  });

  it("fungsi belum dibuat: log menyarankan migrasi-07, pengguna tetap menerima pesan umum", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const galat = galatDari(() => hasilHapusRiwayat({ data: null, error: { code: "PGRST202" } }, { satu: true }));
    expect(galat.status).toBe(500);
    expect(String(log.mock.calls[0][0])).toContain("migrasi-07");
  });

  it("hasil yang bukan angka dianggap gagal", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(galatDari(() => hasilHapusRiwayat({ data: "1", error: null }, { satu: true })).status).toBe(500);
  });

  it("pembatas hapus riwayat: 30 kali per jam", () => {
    expect(PEMBATAS.hapusRiwayatPengguna.batas).toBe(30);
    expect(PEMBATAS.hapusRiwayatPengguna.jendelaMs).toBe(60 * 60 * 1000);
  });

  it("DELETE dari Origin lain ditolak 403", () => {
    const situs = "https://nadalaya.contoh";
    const req = new Request(`${situs}/api/riwayat`, { method: "DELETE", headers: { origin: "https://evil.com" } });
    expect(galatDari(() => wajibAsalSama(req, () => situs)).status).toBe(403);
    const sah = new Request(`${situs}/api/riwayat`, { method: "DELETE", headers: { origin: situs } });
    expect(() => wajibAsalSama(sah, () => situs)).not.toThrow();
  });
});

// Migrasi asli (migrasi-07) diuji di PostgreSQL WebAssembly, tanpa jaringan.
const skema = readFileSync("supabase/schema.sql", "utf8");
const migrasi02 = readFileSync("supabase/migrasi-02-keamanan-sesi.sql", "utf8");
const migrasi07 = readFileSync("supabase/migrasi-07-hapus-riwayat.sql", "utf8");

function potong(teks: string, awal: string, akhir: string) {
  const a = teks.indexOf(awal);
  const b = teks.indexOf(akhir, a);
  if (a < 0 || b < 0) throw new Error(`bagian tidak ditemukan: ${awal}`);
  return teks.slice(a, b + akhir.length);
}

let db: PGlite;

async function buatPengguna() {
  const { id } = (await db.query<{ id: string }>("insert into auth.users default values returning id")).rows[0];
  await db.query("insert into public.users (id, nama, email) values ($1, 'Pengguna Uji', $2)", [id, `${id}@contoh.com`]);
  return id;
}

async function buatLatihan(userId: string, materiId: string) {
  const { id: sesiId } = (
    await db.query<{ id: string }>(
      "insert into public.sesi_analisis (user_id, materi_id, status, selesai_at) values ($1, $2, 'selesai', now()) returning id",
      [userId, materiId],
    )
  ).rows[0];
  const { id } = (
    await db.query<{ id: string }>(
      "insert into public.riwayat_latihan (user_id, materi_id, sesi_id, skor) values ($1, $2, $3, 80) returning id",
      [userId, materiId, sesiId],
    )
  ).rows[0];
  return id;
}

/** Menjalankan kueri dengan peran tertentu; untuk authenticated, auth.uid() = uid. */
async function sebagai<T>(peran: "authenticated" | "anon" | "service_role", uid: string | null, fn: () => Promise<T>) {
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [uid ?? ""]);
  await db.exec(`set role ${peran}`);
  try {
    return await fn();
  } finally {
    await db.exec("reset role");
    await db.query("select set_config('request.jwt.claim.sub', '', false)");
  }
}

const jumlah = async (sql: string, param: unknown[] = []) =>
  Number((await db.query<{ n: number }>(sql, param)).rows[0].n);

const hapusRiwayat = async (user: string, riwayat: string | null = null) =>
  Number((await db.query<{ n: number }>("select public.hapus_riwayat($1, $2) n", [user, riwayat])).rows[0].n);

let materiId: string;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key default gen_random_uuid());
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to authenticated;
  `);
  await db.exec(potong(skema, "do $$", "\n$$;"));
  for (const tabel of ["users", "materi_latihan", "sesi_analisis", "riwayat_latihan", "transaksi"]) {
    await db.exec(potong(skema, `create table if not exists public.${tabel}`, "\n);"));
  }
  await db.exec(potong(migrasi02, "alter table public.sesi_analisis add column", ";"));
  await db.exec(potong(skema, "create or replace function public.awal_hari_wib()", "\n$$;"));
  await db.exec(potong(migrasi02, "create or replace function public.jumlah_sesi_selesai_hari_ini", "\n$$;"));
  await db.exec(potong(skema, "alter table public.users            enable row level security;", "-- Storage"));
  // Keadaan database produksi: versi awal migrasi-07 (hak dan policy DELETE) sudah sempat dijalankan.
  await db.exec(`
    grant delete on public.riwayat_latihan to authenticated;
    create policy "Pengguna menghapus riwayat sendiri" on public.riwayat_latihan
      for delete to authenticated using ((select auth.uid()) = user_id);
  `);
  await db.exec(migrasi07);
  await db.exec(migrasi07); // aman dijalankan ulang

  materiId = (
    await db.query<{ id: string }>(
      "insert into public.materi_latihan (judul, jenis, midi_path) values ('Tangga Nada C', 'tangga_nada', 'c.mid') returning id",
    )
  ).rows[0].id;
}, 60_000);

beforeEach(async () => {
  await db.exec("delete from public.riwayat_latihan; delete from public.sesi_analisis; delete from public.users; delete from auth.users;");
});

describe("hapus riwayat lewat server (migrasi-07)", () => {
  it("hak DELETE dan policy DELETE dari versi awal sudah dicabut", async () => {
    expect(await jumlah("select count(*) n from pg_policies where tablename = 'riwayat_latihan' and cmd = 'DELETE'")).toBe(0);
    expect(await jumlah("select count(*) n from pg_policies where tablename = 'riwayat_latihan' and cmd = 'SELECT'")).toBe(1);
    const a = await buatPengguna();
    await buatLatihan(a, materiId);
    await expect(
      sebagai("authenticated", a, () => db.query("delete from public.riwayat_latihan where user_id = $1", [a])),
    ).rejects.toThrow(/permission denied/);
    expect(await jumlah("select count(*) n from public.riwayat_latihan")).toBe(1);
  });

  it("pengguna dan anon tidak dapat memanggil hapus_riwayat langsung", async () => {
    const a = await buatPengguna();
    await buatLatihan(a, materiId);
    await expect(sebagai("authenticated", a, () => hapusRiwayat(a))).rejects.toThrow(/permission denied/);
    await expect(sebagai("anon", null, () => hapusRiwayat(a))).rejects.toThrow(/permission denied/);
    expect(await jumlah("select count(*) n from public.riwayat_latihan")).toBe(1);
  });

  it("server (service_role) menghapus satu riwayat milik pengguna", async () => {
    const a = await buatPengguna();
    const r = await buatLatihan(a, materiId);
    await buatLatihan(a, materiId);
    expect(await sebagai("service_role", null, () => hapusRiwayat(a, r))).toBe(1);
    expect(await jumlah("select count(*) n from public.riwayat_latihan where id = $1", [r])).toBe(0);
    expect(await jumlah("select count(*) n from public.riwayat_latihan where user_id = $1", [a])).toBe(1);
  });

  it("id riwayat milik orang lain tidak terhapus (0 baris, menjadi 404 di route)", async () => {
    const a = await buatPengguna();
    const b = await buatPengguna();
    const milikB = await buatLatihan(b, materiId);
    expect(await sebagai("service_role", null, () => hapusRiwayat(a, milikB))).toBe(0);
    expect(await jumlah("select count(*) n from public.riwayat_latihan where id = $1", [milikB])).toBe(1);
  });

  it("hapus semua hanya menghapus milik sendiri; sesi dan kuota hari ini tidak berubah", async () => {
    const a = await buatPengguna();
    const b = await buatPengguna();
    await buatLatihan(a, materiId);
    await buatLatihan(a, materiId);
    await buatLatihan(b, materiId);
    const kuotaTerpakai = () => jumlah("select public.jumlah_sesi_selesai_hari_ini($1) n", [a]);
    expect(await kuotaTerpakai()).toBe(2);

    expect(await sebagai("service_role", null, () => hapusRiwayat(a))).toBe(2);
    expect(await jumlah("select count(*) n from public.riwayat_latihan where user_id = $1", [b])).toBe(1);
    expect(await jumlah("select count(*) n from public.sesi_analisis where user_id = $1", [a])).toBe(2);
    expect(await kuotaTerpakai()).toBe(2);

    // Riwayat yang sudah kosong: 0 baris, bukan galat.
    expect(await sebagai("service_role", null, () => hapusRiwayat(a))).toBe(0);
  });

  it("fungsi memakai search_path kosong dan SECURITY DEFINER", async () => {
    const f = (
      await db.query<{ prosecdef: boolean; proconfig: string[] }>(
        "select prosecdef, proconfig from pg_proc where proname = 'hapus_riwayat'",
      )
    ).rows[0];
    expect(f.prosecdef).toBe(true);
    expect(f.proconfig).toContain('search_path=""');
  });
});
