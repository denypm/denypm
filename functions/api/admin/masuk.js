// POST /api/admin/masuk {sandi} — masuk dengan kata sandi cadangan (bila ADMIN_PASSWORD diisi).
import { json, siap, samaAman, buatCookie, asalSama } from "../../_lib.js";

const MAKS_GAGAL = 8; // per 15 menit per alamat IP

export async function onRequestPost({ request, env }) {
  if (!siap(env) || !env.ADMIN_PASSWORD) return json({ galat: "Masuk dengan kata sandi tidak diaktifkan." }, 503);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  const kunciGagal = `gagal:${request.headers.get("cf-connecting-ip") || "lokal"}`;
  const gagal = Number(await env.KONTEN.get(kunciGagal)) || 0;
  if (gagal >= MAKS_GAGAL) return json({ galat: "Terlalu banyak percobaan. Coba lagi 15 menit lagi." }, 429);

  let sandi = "";
  try { sandi = String((await request.json()).sandi || ""); } catch {}
  if (!sandi || !(await samaAman(sandi, env.ADMIN_PASSWORD))) {
    await env.KONTEN.put(kunciGagal, String(gagal + 1), { expirationTtl: 900 });
    return json({ galat: "Kata sandi salah." }, 401);
  }
  await env.KONTEN.delete(kunciGagal);
  return json({ ok: true, siapa: "sandi" }, 200, { "set-cookie": await buatCookie(env, "sandi") });
}
