// POST /api/admin/keluar — hapus sesi login.
import { json, hapusCookie } from "../../_lib.js";

export const onRequestPost = () => json({ ok: true }, 200, { "set-cookie": hapusCookie() });
