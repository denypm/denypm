// POST /api/member/keluar — hapus sesi member.
import { json, hapusCookieMember } from "../../_lib.js";

export const onRequestPost = () => json({ ok: true }, 200, { "set-cookie": hapusCookieMember() });
