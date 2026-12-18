// /odos/* — One Day One Student hanya untuk member Digital Teacher Club yang sudah masuk dengan Google.
import { memberMasuk } from "../_lib.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function onRequest({ request, env, next }) {
  if (await memberMasuk(request, env)) {
    const r = await next();
    const h = new Headers(r.headers);
    h.set("cache-control", "private, no-store");
    h.set("x-robots-tag", "noindex, nofollow");
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  }
  return new Response(halamanMasuk(env.GOOGLE_CLIENT_ID), {
    status: 401,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "x-frame-options": "DENY" },
  });
}

const halamanMasuk = clientId => `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Masuk · One Day One Student</title>
<link rel="icon" type="image/svg+xml" href="/img/dtc-ikon.svg">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(120% 80% at 80% 0%,#2F66D0 0%,#17213A 60%);color:#17213A;font:500 16px/1.5 "Plus Jakarta Sans",system-ui,sans-serif}
.k{width:100%;max-width:420px;background:#fff;border-radius:28px;padding:30px 26px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center}
.lg{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:20px;background:linear-gradient(135deg,#6EA8FF,#2F66D0);box-shadow:0 8px 20px rgba(47,102,208,.3)}
.ch{display:inline-block;margin-top:16px;background:#FFF4CC;color:#8A6200;font-weight:800;font-size:12px;letter-spacing:.12em;border-radius:999px;padding:5px 12px}
h1{font-size:26px;font-weight:800;letter-spacing:-.02em;margin:10px 0 6px}p{margin:0;color:#5A6482}
#g{display:flex;justify-content:center;margin:24px 0 8px;min-height:44px}
.msg{margin-top:12px;font-weight:600;font-size:14.5px;border-radius:14px;padding:12px 14px;text-align:left}
.msg.err{background:#FFEDEA;color:#9B2C1F}.msg.ok{background:#E6F7EF;color:#17643F}
.wa{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;min-height:50px;border-radius:999px;background:#25D366;color:#fff;font-weight:800;text-decoration:none}
.sm{font-size:13px;margin-top:18px}.sm a{color:#2F66D0;font-weight:700}
</style></head><body>
<main class="k">
  <span class="lg"><img src="/img/dtc-putih.svg" alt="DTC" width="34" height="37"></span>
  <div><span class="ch">EKSKLUSIF MEMBER</span></div>
  <h1>One Day One Student</h1>
  <p>Conversation deck &amp; jurnal wali kelas, khusus member Digital Teacher Club. Masuk dengan akun Google yang terdaftar sebagai member.</p>
  <div id="g">${clientId ? "" : '<p class="msg err">Login member belum disiapkan.</p>'}</div>
  <div id="pesan" aria-live="polite"></div>
  <p class="sm">Belum member? <a href="/ruang#paket">Lihat paket Digital Teacher Club</a></p>
</main>
${clientId ? `<script src="https://accounts.google.com/gsi/client" async defer onload="mulai()"></script>` : ""}
<script>
const CLIENT = ${JSON.stringify(clientId || "")};
let wa = "6285895732319";
fetch("/api/konten").then(r => r.json()).then(k => { if (k?.umum?.whatsapp) wa = k.umum.whatsapp; }).catch(() => {});
const tampil = (html, kelas) => { document.getElementById("pesan").innerHTML = html ? '<div class="msg ' + kelas + '">' + html + '</div>' : ""; };
const e = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
async function masuk(res) {
  tampil("Memeriksa akun…", "ok");
  try {
    const r = await fetch("/api/member/masuk-google", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ credential: res.credential }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { tampil("Berhasil masuk. Membuka…", "ok"); location.reload(); return; }
    if (r.status === 403 && j.email) {
      const t = "Halo Kak Deny, saya ingin akses One Day One Student. Email Google saya: " + j.email;
      tampil("Akun <b>" + e(j.email) + "</b> belum terdaftar sebagai member.<a class=\\"wa\\" target=\\"_blank\\" rel=\\"noopener\\" href=\\"https://wa.me/" + wa + "?text=" + encodeURIComponent(t) + "\\">Minta akses lewat WhatsApp</a>", "err");
      return;
    }
    tampil(e(j.galat || "Gagal masuk. Coba lagi."), "err");
  } catch { tampil("Koneksi terputus. Coba lagi.", "err"); }
}
function mulai() {
  google.accounts.id.initialize({ client_id: CLIENT, callback: masuk, ux_mode: "popup" });
  google.accounts.id.renderButton(document.getElementById("g"), { theme: "filled_blue", size: "large", shape: "pill", text: "signin_with", locale: "id" });
}
</script>
</body></html>`;
