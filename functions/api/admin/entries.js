import { json, db, body } from "../../_lib/util.js";

const MAX = 5000;
export async function onRequestGet({ env }) {
  const d = await db(env);
  const [list, total] = await d.batch([
    d.prepare("SELECT id, kind, email, data, done, created FROM entries ORDER BY id DESC LIMIT " + MAX),
    d.prepare("SELECT COUNT(*) AS n, COUNT(DISTINCT CASE WHEN kind IN ('newsletter','waitlist') THEN email END) AS subscribers FROM entries")
  ]);
  return json({
    total: total.results[0].n, subscribers: total.results[0].subscribers,
    entries: list.results.map((r) => ({ id: r.id, kind: r.kind, email: r.email, data: JSON.parse(r.data), done: !!r.done, created: r.created }))
  });
}
export async function onRequestPost({ request, env }) {
  const b = await body(request, 500);
  if (!b || !Number.isInteger(b.id)) return json({ error: "bad request" }, 400);
  const d = await db(env);
  if (b.action === "done" || b.action === "undone") await d.prepare("UPDATE entries SET done = ? WHERE id = ?").bind(b.action === "done" ? 1 : 0, b.id).run();
  else if (b.action === "delete") await d.prepare("DELETE FROM entries WHERE id = ?").bind(b.id).run();
  else return json({ error: "bad request" }, 400);
  return json({ ok: true });
}
