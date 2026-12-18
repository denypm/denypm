// Alat bersama untuk API panel admin denypm.
// Pengaturan di Cloudflare Pages (Settings → Bindings / Variables and Secrets):
//   KONTEN           : KV namespace tempat isi situs disimpan
//   SESSION_SECRET   : secret, kunci acak untuk menandatangani cookie login
//   GOOGLE_CLIENT_ID : ID klien OAuth Google (publik) untuk tombol "Masuk dengan Google"
//   ADMIN_EMAIL      : email Google yang boleh jadi admin (boleh beberapa, pisahkan koma)
//   ADMIN_PASSWORD   : (opsional) secret, kata sandi cadangan bila Google tidak bisa dipakai

export const COOKIE = "dpm_admin";
export const PENANDA = "dpm_admin_ada"; // cookie biasa (tanpa rahasia) agar halaman tahu perlu menampilkan mode admin
const UMUR_SESI = 7 * 24 * 3600; // 7 hari

export const json = (data, status = 200, extra = {}) => {
  const headers = new Headers({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  for (const [k, v] of Object.entries(extra)) for (const x of [].concat(v)) headers.append(k, x);
  return new Response(JSON.stringify(data), { status, headers });
};

const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
const b64u = s => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));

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

export const pakaiGoogle = env => Boolean(env.GOOGLE_CLIENT_ID && env.ADMIN_EMAIL);
export function siap(env) {
  return Boolean(env.KONTEN && env.SESSION_SECRET && (pakaiGoogle(env) || env.ADMIN_PASSWORD));
}
export const emailAdmin = env => String(env.ADMIN_EMAIL || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);

// Cookie sesi: <kedaluwarsa>.<siapa (base64url)>.<tanda tangan>
export async function buatCookie(env, siapa) {
  const exp = Math.floor(Date.now() / 1000) + UMUR_SESI, w = b64u(siapa);
  const sig = await hmac(env.SESSION_SECRET, `admin.${exp}.${w}`);
  return [
    `${COOKIE}=${exp}.${w}.${sig}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${UMUR_SESI}`,
    `${PENANDA}=1; Path=/; Secure; SameSite=Lax; Max-Age=${UMUR_SESI}`,
  ];
}

export const hapusCookie = () => [
  `${COOKIE}=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0`,
  `${PENANDA}=; Path=/; Secure; SameSite=Lax; Max-Age=0`,
];

// Mengembalikan nama/email admin bila sesi sah, atau false.
export async function sudahMasuk(request, env) {
  if (!siap(env)) return false;
  const raw = request.headers.get("cookie") || "";
  const m = raw.match(new RegExp(`(?:^|;\\s*)${COOKIE}=(\\d+)\\.([A-Za-z0-9_-]+)\\.([a-f0-9]{64})`));
  if (!m) return false;
  const exp = Number(m[1]);
  if (!(exp > Date.now() / 1000)) return false;
  if (!(await samaAman(m[3], await hmac(env.SESSION_SECRET, `admin.${exp}.${m[2]}`)))) return false;
  const siapa = unb64u(m[2]);
  // Email yang dicabut dari ADMIN_EMAIL langsung kehilangan akses.
  if (siapa !== "sandi" && !emailAdmin(env).includes(siapa)) return false;
  return siapa;
}

/* ---------------- Masuk dengan Google ---------------- */
let kunciGoogle = { exp: 0, keys: [] };
async function ambilKunciGoogle(ambil = fetch) {
  if (kunciGoogle.exp > Date.now()) return kunciGoogle.keys;
  const r = await ambil("https://www.googleapis.com/oauth2/v3/certs");
  if (!r.ok) throw new Error("Tidak bisa menghubungi Google");
  const maxAge = Number((r.headers.get("cache-control") || "").match(/max-age=(\d+)/)?.[1]) || 3600;
  kunciGoogle = { exp: Date.now() + maxAge * 1000, keys: (await r.json()).keys };
  return kunciGoogle.keys;
}

// Periksa ID token dari tombol Google. Mengembalikan email (huruf kecil) bila sah.
export async function cekTokenGoogle(token, clientId, ambil = fetch) {
  const bagian = String(token || "").split(".");
  if (bagian.length !== 3) throw new Error("Token Google tidak valid");
  const [h, p, sig] = bagian;
  let kepala, isi;
  try { kepala = JSON.parse(unb64u(h)); isi = JSON.parse(unb64u(p)); } catch { throw new Error("Token Google tidak valid"); }
  if (kepala.alg !== "RS256") throw new Error("Token Google tidak valid");
  const jwk = (await ambilKunciGoogle(ambil)).find(k => k.kid === kepala.kid);
  if (!jwk) throw new Error("Kunci Google tidak dikenal");
  const kunci = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ttd = Uint8Array.from(unb64u(sig), c => c.charCodeAt(0));
  if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", kunci, ttd, enc.encode(`${h}.${p}`)))) throw new Error("Tanda tangan Google tidak sah");
  const kini = Date.now() / 1000;
  if (!["accounts.google.com", "https://accounts.google.com"].includes(isi.iss)) throw new Error("Penerbit token salah");
  if (isi.aud !== clientId) throw new Error("Token bukan untuk situs ini");
  if (!(isi.exp > kini - 60)) throw new Error("Token Google kedaluwarsa");
  if (isi.email_verified !== true && isi.email_verified !== "true") throw new Error("Email Google belum terverifikasi");
  return String(isi.email || "").toLowerCase();
}
export const _ujiReset = () => { kunciGoogle = { exp: 0, keys: [] }; };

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

/* ---------------- Member: fitur eksklusif (One Day One Student di /odos/) ----------------
   Daftar email member disimpan di KV kunci "member:daftar" (TIDAK ikut /api/konten yang publik),
   diatur dari panel admin. Email di ADMIN_EMAIL selalu boleh masuk. */
export const COOKIE_MEMBER = "dpm_member";
const UMUR_MEMBER = 30 * 24 * 3600; // 30 hari
export const KUNCI_MEMBER = "member:daftar";
export const rapikanEmail = arr => [...new Set((Array.isArray(arr) ? arr : []).map(x => String(x).trim().toLowerCase()).filter(x => x.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)))].slice(0, 3000);
export async function daftarMember(env) {
  const v = env.KONTEN && (await env.KONTEN.get(KUNCI_MEMBER, "json"));
  return Array.isArray(v) ? v : [];
}
export async function bolehMember(env, email) {
  email = String(email || "").toLowerCase();
  return Boolean(email) && (emailAdmin(env).includes(email) || (await daftarMember(env)).includes(email));
}
export async function buatCookieMember(env, email) {
  const exp = Math.floor(Date.now() / 1000) + UMUR_MEMBER, w = b64u(email);
  const sig = await hmac(env.SESSION_SECRET, `member.${exp}.${w}`);
  return `${COOKIE_MEMBER}=${exp}.${w}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${UMUR_MEMBER}`;
}
export const hapusCookieMember = () => `${COOKIE_MEMBER}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
// Mengembalikan email member bila sesi sah dan email masih terdaftar, atau false.
export async function memberMasuk(request, env) {
  if (!env.SESSION_SECRET) return false;
  const raw = request.headers.get("cookie") || "";
  const m = raw.match(new RegExp(`(?:^|;\\s*)${COOKIE_MEMBER}=(\\d+)\\.([A-Za-z0-9_-]+)\\.([a-f0-9]{64})`));
  if (!m || !(Number(m[1]) > Date.now() / 1000)) return false;
  if (!(await samaAman(m[3], await hmac(env.SESSION_SECRET, `member.${m[1]}.${m[2]}`)))) return false;
  const email = unb64u(m[2]);
  // Member yang dihapus dari daftar langsung kehilangan akses.
  return (await bolehMember(env, email)) ? email : false;
}
