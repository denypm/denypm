// GET /api/konten — isi situs untuk pengunjung (dibaca halaman utama & Ruang GuruSiap).
import { json, bacaKonten } from "../_lib.js";

export async function onRequestGet({ env, request }) {
  const isi = await bacaKonten(env, request);
  return json(isi, 200, { "cache-control": "public, max-age=30" });
}
