import { json, loggedIn, passwordOk, sameOrigin } from "../../_lib/util.js";

// 後台所有 API 都先過這關；只有登入本身不用先登入
export async function onRequest({ request, env, next }) {
  if (!env.DB || !passwordOk(env)) return json({ error: "setup", db: !!env.DB, password: passwordOk(env) }, 503);
  if (request.method !== "GET" && !sameOrigin(request)) return json({ error: "origin" }, 403);
  if (new URL(request.url).pathname.replace(/\/+$/, "") !== "/api/admin/login" && !(await loggedIn(request, env))) return json({ error: "login" }, 401);
  try { return await next(); } catch (e) { console.error("admin", e && e.message); return json({ error: "server" }, 500); }
}
