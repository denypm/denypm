// GET /api/admin/riwayat         — daftar versi tersimpan (terbaru dulu)
// GET /api/admin/riwayat?v=<id>  — isi satu versi, untuk dipulihkan dari panel
import { json, sudahMasuk } from "../../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!(await sudahMasuk(request, env))) return json({ galat: "Silakan masuk dulu." }, 401);
  const v = new URL(request.url).searchParams.get("v");
  if (v) {
    if (!/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(v)) return json({ galat: "Versi tidak valid." }, 400);
    const isi = await env.KONTEN.get(`riwayat:${v}`, "json");
    return isi ? json(isi) : json({ galat: "Versi tidak ditemukan." }, 404);
  }
  const { keys } = await env.KONTEN.list({ prefix: "riwayat:" });
  return json(keys.map(k => k.name.slice(8)).sort().reverse().slice(0, 30));
}
