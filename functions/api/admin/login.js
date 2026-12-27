import { json, db, bucket, hitCount, hit, body, checkPassword, sessionCookie } from "../../_lib/util.js";

export async function onRequestPost({ request, env }) {
  const b = await body(request, 2000);
  if (!b || typeof b.password !== "string") return json({ error: "bad request" }, 400);
  const d = await db(env), key = await bucket(request, env, "login");
  if (await hitCount(d, key, 900) >= 8) return json({ error: "too many" }, 429);
  if (!(await checkPassword(env, b.password))) { await hit(d, key); return json({ error: "password" }, 401); }
  return json({ ok: true }, 200, { "Set-Cookie": await sessionCookie(env) });
}
