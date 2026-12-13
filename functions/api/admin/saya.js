// GET /api/admin/saya — siapa yang sedang masuk (dipakai situs utama untuk menampilkan mode admin).
import { json, sudahMasuk, hapusCookie } from "../../_lib.js";

export async function onRequestGet({ request, env }) {
  const siapa = await sudahMasuk(request, env);
  // Sesi tidak sah: hapus juga cookie penanda agar halaman berhenti bertanya.
  return siapa ? json({ siapa }) : json({ galat: "Belum masuk." }, 401, { "set-cookie": hapusCookie() });
}
