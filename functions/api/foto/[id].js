// GET /api/foto/:id         — tampilkan foto photobooth
// GET /api/foto/:id?unduh=1 — paksa unduh sebagai file
import { json } from "../../_lib.js";
import { gudang } from "./index.js";

export async function onRequestGet({ params, request, env }) {
  const id = String(params.id || "");
  if (!/^[A-Za-z0-9]{6,20}$/.test(id)) return json({ galat: "Foto tidak ditemukan." }, 404);
  const kv = gudang(env);
  const data = kv && (await kv.get(`foto:${id}`, "arrayBuffer"));
  if (!data) return json({ galat: "Foto tidak ditemukan atau sudah kedaluwarsa." }, 404);
  const headers = new Headers({
    "content-type": "image/jpeg",
    "cache-control": "public, max-age=86400, immutable",
    "x-content-type-options": "nosniff",
  });
  if (new URL(request.url).searchParams.has("unduh")) headers.set("content-disposition", `attachment; filename="photobooth-${id}.jpg"`);
  return new Response(data, { headers });
}
