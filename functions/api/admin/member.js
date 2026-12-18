// GET /api/admin/member — daftar email member (perlu login admin)
// PUT /api/admin/member {email: [...]} — simpan daftar baru
import { json, sudahMasuk, asalSama, daftarMember, rapikanEmail, KUNCI_MEMBER } from "../../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!(await sudahMasuk(request, env))) return json({ galat: "Silakan masuk dulu." }, 401);
  return json({ email: await daftarMember(env) });
}

export async function onRequestPut({ request, env }) {
  if (!(await sudahMasuk(request, env))) return json({ galat: "Sesi habis, silakan masuk lagi." }, 401);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  let isi;
  try { isi = await request.json(); } catch { return json({ galat: "Format tidak valid." }, 400); }
  const email = rapikanEmail(isi?.email);
  await env.KONTEN.put(KUNCI_MEMBER, JSON.stringify(email));
  return json({ ok: true, email });
}
