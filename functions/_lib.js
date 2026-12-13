// Alat bersama untuk API panel admin denypm.
// Binding yang dibutuhkan di Cloudflare Pages (Settings → Bindings / Variables):
//   KONTEN          : KV namespace tempat isi situs disimpan
//   ADMIN_PASSWORD  : secret, kata sandi panel admin
//   SESSION_SECRET  : secret, kunci acak untuk menandatangani cookie login

export const COOKIE = "dpm_admin";
const UMUR_SESI = 7 * 24 * 3600; // 7 hari

export const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });

const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}

// Perbandingan waktu-konstan: bandingkan hash, bukan teks aslinya.
export async function samaAman(a, b) {
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(String(a))), crypto.subtle.digest("SHA-256", enc.encode(String(b)))]);
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let beda = 0;
  for (let i = 0; i < p.length; i++) beda |= p[i] ^ q[i];
  return beda === 0;
}

export function siap(env) {
  return Boolean(env.KONTEN && env.ADMIN_PASSWORD && env.SESSION_SECRET);
}

export async function buatCookie(env) {
  const exp = Math.floor(Date.now() / 1000) + UMUR_SESI;
  const sig = await hmac(env.SESSION_SECRET, `admin.${exp}`);
  return `${COOKIE}=${exp}.${sig}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${UMUR_SESI}`;
}

export const hapusCookie = () => `${COOKIE}=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function sudahMasuk(request, env) {
  if (!siap(env)) return false;
  const raw = request.headers.get("cookie") || "";
  const m = raw.match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([a-f0-9]{64})`));
  if (!m) return false;
  const exp = Number(m[1]);
  if (!(exp > Date.now() / 1000)) return false;
  return samaAman(m[2], await hmac(env.SESSION_SECRET, `admin.${exp}`));
}

// Tolak permintaan tulis dari situs lain (lapisan tambahan selain SameSite=Strict).
export function asalSama(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  return new URL(origin).host === new URL(request.url).host;
}

/* ---------------- Validasi isi ---------------- */
// Hanya bidang di bawah ini yang diterima. Bidang lain dibuang.
const S = (max = 200) => ({ t: "s", max });
const U = { t: "u" };
const N = (max = 100000000) => ({ t: "n", max });
const L = (item, max = 40) => ({ t: "l", item, max });
const O = fields => ({ t: "o", fields });

export const SKEMA = O({
  umum: O({ whatsapp: { t: "wa" }, pengguna: S(20), grupInfo: U }),
  profil: O({ nama: S(60), handle: S(60), peran1: S(60), peran2: S(60), kalimat: S(300), tombol1: S(60), tombol2: S(60) }),
  mitra: L(S(80), 60),
  portofolio: L(O({ nama: S(80), label: S(30), ket: S(200), url: U })),
  layanan: L(O({ nama: S(80), ket: S(200) })),
  akun: L(O({ nama: S(80), ket: S(120), url: U })),
  paket: L(O({ id: { t: "id" }, nama: S(40), bulan: N(), tahun: N(), kredit: N(10000), untuk: S(200), poin: L(S(160), 12) }), 4),
  paketKredit: L(O({ nama: S(40), harga: N() }), 8),
  live: L(O({ hari: S(10), tgl: N(31), bln: S(10), judul: S(160), jenis: S(80), jam: S(60), akses: { t: "e", pilih: ["Gratis", "Member", "Eksklusif"] } }), 20),
  rekaman: L(O({ judul: S(160), durasi: S(30) }), 60),
});

export function bersihkan(nilai, skema = SKEMA, jalur = "isi") {
  switch (skema.t) {
    case "s": {
      if (nilai == null) return "";
      if (typeof nilai !== "string" && typeof nilai !== "number") throw new Error(`${jalur} harus teks`);
      const s = String(nilai).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
      if (s.length > skema.max) throw new Error(`${jalur} terlalu panjang (maks ${skema.max} huruf)`);
      if (/[<>]/.test(s)) throw new Error(`${jalur} tidak boleh memuat tanda < atau >`);
      return s;
    }
    case "id": {
      const s = String(nilai ?? "").trim().toLowerCase();
      if (!/^[a-z0-9-]{1,30}$/.test(s)) throw new Error(`${jalur} hanya huruf kecil, angka, dan tanda minus`);
      return s;
    }
    case "u": {
      const s = String(nilai ?? "").trim();
      if (!s) return "";
      if (s.length > 500 || !/^https?:\/\/[^\s"'<>]+$/i.test(s)) throw new Error(`${jalur} harus link yang diawali https://`);
      return s;
    }
    case "wa": {
      const s = String(nilai ?? "").replace(/\D/g, "").replace(/^0/, "62");
      if (!/^62\d{8,13}$/.test(s)) throw new Error(`${jalur}: nomor WhatsApp tidak valid (contoh 6285…)`);
      return s;
    }
    case "n": {
      const n = Number(nilai);
      if (!Number.isFinite(n) || n < 0 || n > skema.max) throw new Error(`${jalur} harus angka 0–${skema.max}`);
      return Math.round(n);
    }
    case "e": {
      if (!skema.pilih.includes(nilai)) throw new Error(`${jalur} harus salah satu: ${skema.pilih.join(", ")}`);
      return nilai;
    }
    case "l": {
      if (!Array.isArray(nilai)) throw new Error(`${jalur} harus daftar`);
      if (nilai.length > skema.max) throw new Error(`${jalur} maksimal ${skema.max} baris`);
      return nilai.map((x, i) => bersihkan(x, skema.item, `${jalur} #${i + 1}`));
    }
    case "o": {
      if (!nilai || typeof nilai !== "object" || Array.isArray(nilai)) throw new Error(`${jalur} tidak valid`);
      const out = {};
      for (const [k, sk] of Object.entries(skema.fields)) if (k in nilai) out[k] = bersihkan(nilai[k], sk, `${jalur} › ${k}`);
      return out;
    }
  }
  throw new Error("skema tidak dikenal");
}

export async function bacaKonten(env, request) {
  const simpan = env.KONTEN && (await env.KONTEN.get("konten", "json"));
  if (simpan) return simpan;
  // Belum pernah disimpan: pakai isi bawaan dari file statis.
  const r = await env.ASSETS.fetch(new URL("/data/konten.json", request.url));
  return r.ok ? r.json() : {};
}
