// POST /api/foto — photobooth mengunggah 1 foto (JPEG mentah di body). Balasan: { id, hari }.
// Foto disimpan di KV dan otomatis terhapus setelah beberapa hari.
// Pengaturan opsional di Cloudflare Pages:
//   FOTO          : KV namespace khusus foto (bila kosong, memakai KONTEN)
//   FOTO_HARI     : lama foto disimpan, dalam hari (bawaan 7, maks 30)
//   PHOTOBOOTH_KEY: secret; bila diisi, hanya booth yang tahu kunci ini yang boleh mengunggah
import { json, samaAman, asalSama } from "../../_lib.js";

const MAKS = 6 * 1024 * 1024; // 6 MB
const HURUF = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const gudang = env => env.FOTO || env.KONTEN;
export const lamaHari = env => Math.min(30, Math.max(1, Number(env.FOTO_HARI) || 7));

function idAcak(n = 10) {
  const b = crypto.getRandomValues(new Uint8Array(n));
  return [...b].map(x => HURUF[x % HURUF.length]).join("");
}

export async function onRequestPost({ request, env }) {
  const kv = gudang(env);
  if (!kv) return json({ galat: "Penyimpanan foto belum diatur (KV FOTO / KONTEN)." }, 503);
  if (!asalSama(request)) return json({ galat: "Asal permintaan tidak dikenal." }, 403);
  if (env.PHOTOBOOTH_KEY && !(await samaAman(request.headers.get("x-booth-key") || "", env.PHOTOBOOTH_KEY)))
    return json({ galat: "Kunci booth salah. Isi di Pengaturan booth.", kunci: true }, 401);

  const panjang = Number(request.headers.get("content-length") || 0);
  if (panjang > MAKS) return json({ galat: "Foto terlalu besar." }, 413);
  const data = await request.arrayBuffer();
  if (data.byteLength > MAKS) return json({ galat: "Foto terlalu besar." }, 413);
  const b = new Uint8Array(data, 0, Math.min(3, data.byteLength));
  if (!(b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)) return json({ galat: "Hanya menerima foto JPEG." }, 415);

  const hari = lamaHari(env), id = idAcak();
  await kv.put(`foto:${id}`, data, { expirationTtl: hari * 86400, metadata: { t: Date.now() } });
  return json({ id, hari });
}
