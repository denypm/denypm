// GET  /api/admin/konten — isi terkini (perlu login)
// PUT  /api/admin/konten — simpan isi baru (perlu login). Versi lama masuk riwayat 90 hari.
import { json, sudahMasuk, asalSama, bersihkan, bacaKonten } from "../../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!(await sudahMasuk(request, env))) return json({ galat: "Silakan masuk dulu." }, 401);
  return json(await bacaKonten(env, request));
}

export async function onRequestPut({ request, env }) {
  if (!(await sudahMasuk(request, env))) return json({ galat: "Sesi habis, silakan masuk lagi." }, 401);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  const teks = await request.text();
  if (teks.length > 200000) return json({ galat: "Isi terlalu besar." }, 413);
  let isi;
  try { isi = bersihkan(JSON.parse(teks)); } catch (e) { return json({ galat: e.message || "Format isi tidak valid." }, 400); }

  const lama = await env.KONTEN.get("konten");
  if (lama) await env.KONTEN.put(`riwayat:${new Date().toISOString()}`, lama, { expirationTtl: 90 * 24 * 3600 });
  isi.diubah = new Date().toISOString();
  await env.KONTEN.put("konten", JSON.stringify(isi));
  return json({ ok: true, diubah: isi.diubah });
}
