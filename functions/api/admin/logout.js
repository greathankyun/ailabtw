import { json, clearCookie } from "../../_lib/util.js";
export const onRequestPost = () => json({ ok: true }, 200, { "Set-Cookie": clearCookie() });
