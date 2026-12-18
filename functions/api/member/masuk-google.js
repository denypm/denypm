// POST /api/member/masuk-google {credential} — member Digital Teacher Club masuk dengan Google.
import { json, asalSama, cekTokenGoogle, bolehMember, buatCookieMember } from "../../_lib.js";

export async function onRequestPost({ request, env }) {
  if (!env.SESSION_SECRET || !env.GOOGLE_CLIENT_ID || !env.KONTEN) return json({ galat: "Login member belum disiapkan." }, 503);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  let email;
  try {
    const { credential } = await request.json();
    email = await cekTokenGoogle(credential, env.GOOGLE_CLIENT_ID);
  } catch (e) {
    return json({ galat: e.message || "Gagal memeriksa akun Google." }, 401);
  }
  if (!(await bolehMember(env, email))) return json({ galat: "Akun ini belum terdaftar sebagai member.", email }, 403);
  return json({ ok: true, email }, 200, { "set-cookie": await buatCookieMember(env, email) });
}
