// POST /api/admin/masuk-google {credential} — masuk dengan akun Google yang terdaftar di ADMIN_EMAIL.
import { json, siap, pakaiGoogle, emailAdmin, cekTokenGoogle, buatCookie, asalSama } from "../../_lib.js";

export async function onRequestPost({ request, env }) {
  if (!siap(env) || !pakaiGoogle(env)) return json({ galat: "Masuk dengan Google belum disiapkan." }, 503);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  let email;
  try {
    const { credential } = await request.json();
    email = await cekTokenGoogle(credential, env.GOOGLE_CLIENT_ID);
  } catch (e) {
    return json({ galat: e.message || "Gagal memeriksa akun Google." }, 401);
  }
  if (!emailAdmin(env).includes(email)) return json({ galat: "Akun Google ini bukan admin." }, 403);
  return json({ ok: true, siapa: email }, 200, { "set-cookie": await buatCookie(env, email) });
}
