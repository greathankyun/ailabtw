import { json, db, sameOrigin, bucket, hitCount, hit, body, now } from "../_lib/util.js";

// 每種表單可以存的欄位，其他一律丟掉
const KINDS = {
  newsletter: { fields: ["想試用"], email: true },
  waitlist: { fields: ["想試用"], email: true },
  wish: { fields: ["行業", "痛點"], need: "痛點" },
  inquiry: { fields: ["稱呼", "想解決的問題", "參考作品或連結", "預算範圍", "希望完成時間"], email: true, need: "想解決的問題" }
};
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: "origin" }, 403);
  const b = await body(request);
  const k = b && Object.hasOwn(KINDS, b.kind) ? KINDS[b.kind] : null;
  if (!k || !b.fields || typeof b.fields !== "object") return json({ error: "bad request" }, 400);
  if (b.website) return json({ ok: true }); // 機器人才會填的隱藏欄位

  const email = clean(b.fields.Email, 254).toLowerCase();
  if ((k.email || email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "email" }, 400);
  const data = {};
  for (const f of k.fields) { const v = clean(b.fields[f], 3000); if (v) data[f] = v; }
  if (k.need && !data[k.need]) return json({ error: "missing" }, 400);

  try {
    const d = await db(env);
    if (!d) return json({ error: "not configured" }, 503);
    const key = await bucket(request, env, "submit");
    if (await hitCount(d, key, 600) >= 10) return json({ error: "too many" }, 429);
    await hit(d, key);
    await d.prepare("INSERT INTO entries (kind, email, data, created) VALUES (?, ?, ?, ?)").bind(b.kind, email, JSON.stringify(data), now()).run();
    return json({ ok: true });
  } catch (e) {
    console.error("submit", e && e.message);
    return json({ error: "server" }, 500);
  }
}
