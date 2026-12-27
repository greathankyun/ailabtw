// 表單與名單後台共用的工具。需要兩個 Cloudflare 設定：
//   DB              D1 資料庫（資料表會自動建立）
//   ADMIN_PASSWORD  後台密碼（Secret，至少 12 個字）
const enc = new TextEncoder();
export const DAY = 86400;
export const now = () => Math.floor(Date.now() / 1000);

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers }
  });
}

let ready; // 每個執行個體只建一次表
export function db(env) {
  if (!env.DB) return null;
  ready = ready || env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, email TEXT NOT NULL DEFAULT '', data TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS hits (bucket TEXT NOT NULL, created INTEGER NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS hits_bucket ON hits (bucket, created)")
  ]).catch((e) => { ready = null; throw e; });
  return ready.then(() => env.DB);
}

export const passwordOk = (env) => typeof env.ADMIN_PASSWORD === "string" && env.ADMIN_PASSWORD.length >= 12;

async function hmac(secret, text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}
function same(a, b) { // 兩邊都是固定長度的雜湊，比對時間不隨內容改變
  let d = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
export async function checkPassword(env, input) {
  return same(await hmac("compare", String(input)), await hmac("compare", env.ADMIN_PASSWORD));
}

const COOKIE = "__Host-ailab_admin";
const setCookie = (v, age) => `${COOKIE}=${v}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;
export async function sessionCookie(env) { // 用密碼簽章：換密碼後，舊登入全部失效
  const exp = String(now() + 30 * DAY);
  return setCookie(exp + "." + await hmac(env.ADMIN_PASSWORD, "session:" + exp), 30 * DAY);
}
export const clearCookie = () => setCookie("", 0);
export async function loggedIn(request, env) {
  if (!passwordOk(env)) return false;
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=(\\d+)\\.([0-9a-f]{64})(?:;|$)"));
  return !!m && Number(m[1]) > now() && same(m[2], await hmac(env.ADMIN_PASSWORD, "session:" + m[1]));
}

// 只接受從自己網站送來的請求
export const sameOrigin = (request) => request.headers.get("Origin") === new URL(request.url).origin;

// 只存 IP 的雜湊，一天後刪除
export async function bucket(request, env, name) {
  return name + ":" + (await hmac("ip:" + (env.ADMIN_PASSWORD || ""), request.headers.get("CF-Connecting-IP") || "local")).slice(0, 32);
}
export async function hitCount(d, key, seconds) {
  return (await d.prepare("SELECT COUNT(*) AS n FROM hits WHERE bucket = ? AND created > ?").bind(key, now() - seconds).first()).n;
}
export function hit(d, key) {
  return d.batch([
    d.prepare("DELETE FROM hits WHERE created < ?").bind(now() - DAY),
    d.prepare("INSERT INTO hits (bucket, created) VALUES (?, ?)").bind(key, now())
  ]);
}

export async function body(request, max = 20000) {
  if (!(request.headers.get("Content-Type") || "").startsWith("application/json")) return null;
  const text = await request.text();
  if (text.length > max) return null;
  try { const v = JSON.parse(text); return v && typeof v === "object" && !Array.isArray(v) ? v : null; } catch (e) { return null; }
}
