// GET /api/admin/config — cara masuk yang tersedia (ID klien Google bersifat publik).
import { json, pakaiGoogle } from "../../_lib.js";

export const onRequestGet = ({ env }) => json({ google: pakaiGoogle(env) ? env.GOOGLE_CLIENT_ID : null, sandi: Boolean(env.ADMIN_PASSWORD) });
