// 產生 /demo/handoff/：病房交班系統的公開試玩版（只有虛構病人，不連任何伺服器）
// 用法見同資料夾 README.md。來源是交班系統 repo 的 web/，輸出會整個覆蓋 demo/handoff/。
// 每個替換都會檢查有沒有找到目標，來源改版後對不上就直接停下來，不會悄悄產出漏改的版本。
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const [src, deps] = process.argv.slice(2);
if (!src) throw Error("用法：node build.mjs <交班系統的 web 資料夾> [裝有 esbuild 與 postcss 的資料夾]");
const req = createRequire(path.resolve(deps || ".", "x.js"));
const esbuild = req("esbuild"), postcss = req("postcss");
const out = path.resolve(import.meta.dirname, "../../demo/handoff");
const read = f => fs.readFileSync(path.join(src, f), "utf8").replace(/\r\n/g, "\n");
function sub(s, find, to, what, min = 1) {
  const n = typeof find === "string" ? s.split(find).length - 1 : (s.match(find) || []).length;
  if (n < min) throw Error("找不到要替換的內容：" + what);
  return typeof find === "string" ? s.split(find).join(to) : s.replace(find, to);
}

// 病房代碼換成 A1、A2…（代碼清單直接從來源讀，這裡不寫出來）
let demo = read("demo.js"), app = read("app.js"), html = read("index.html"), theme = read("theme.js");
const codes = [...demo.match(/var UNITS = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const fake = Object.fromEntries(codes.map((c, i) => [c, (i < 5 ? "A" : "B") + (i % 5 + 1)]));
function wards(s) {
  s = s.replace(/'([0-9A-Z]{2,4})'/g, (m, c) => (fake[c] ? `'${fake[c]}'` : m));
  for (const c of codes) if (/\d/.test(c)) s = s.replace(new RegExp(`(?<![0-9A-Za-z])0?${c}(?![A-Za-z])`, "g"), fake[c]);
  return s;
}

/* 示範資料：永遠開啟 */
demo = sub(demo, "if (!on) return;", "", "示範模式開關");
demo = sub(demo, /'\d+\/\d+ CBC:/, "'今早 CBC:", "檢查日期");

/* 主程式：沒有登入、更新檢查、離線快取 */
app = sub(app, "function exitDemo() { location.href = location.pathname; }", 'function exitDemo() { location.href = "../../works/handoff/"; }', "離開示範");
app = sub(app, "if ('serviceWorker' in navigator) {", "if (false) {", "service worker");
app = sub(app, "async function checkVersion() {", "async function checkVersion() { return;", "更新檢查");
app = sub(app, "document.title = '示範模式・交班單';", "", "標題");
app = sub(app, "病人全部是虛構的，修改只留在這個畫面，不會存到真正的交班單", "病人全部是虛構的，可以隨意修改，關掉就還原。請勿輸入真實病人資料", "示範提示");
app = sub(app, "🚪 離開示範模式", "🚪 回到介紹頁", "選單文字");
app = sub(app, /<button type="button" class="btn">離開示範<\/button>/, '<button type="button" class="btn">回到介紹頁</button>', "提示列按鈕");
app = sub(app, /const PALETTES = \{[\s\S]*?\};/, "const PALETTES = { blue: '藍色', coffee: '咖啡色', auto: '自動' };", "配色清單");
app = sub(app, /[A-Z]{2} 活動總表/g, "活動總表", "科別名稱");
app = sub(app, /內容有誤請告訴 [A-Za-z]+/g, "內容有誤請告訴管理者", "人名");
app = sub(app, /其他[^病'"`]{1,3}病房的病人/g, "其他病房的病人", "科別名稱");
demo = sub(demo, /[A-Z]{2} 活動總表/g, "活動總表", "科別名稱");

/* 配色：只留藍色、咖啡色 */
theme = sub(theme, /var FIXED = \[[\s\S]*?\];/, "var FIXED = ['coffee'];", "配色");
theme = sub(theme, /var BAR = \{[\s\S]*?\};/, "var BAR = { blue: '#1f5f8b', coffee: '#6b4a33' };", "配色");
theme = sub(theme, /var LEGACY = \{[\s\S]*?\};/, "var LEGACY = {};", "配色");
theme = sub(theme, /function heroChar\(\) \{.*\}/, "function heroChar() { return ''; }", "側邊角色");
theme = sub(theme, /setHeroChar: function \(c\) \{.*\},/, "setHeroChar: function () {},", "側邊角色");

const css = postcss.parse(read("styles.css"));
css.walkRules(r => {
  if (r.parent.type === "atrule" && /keyframes/.test(r.parent.name)) return;
  const keep = r.selectors.filter(s => !/\[data-palette[\^*$~|]?="(?!coffee")/.test(s) && !/\.tp(?![\w-])/.test(s) && !/\[data-ha-/.test(s));
  if (!keep.length) r.remove(); else if (keep.length < r.selectors.length) r.selectors = keep;
});
css.walkAtRules(a => { if (a.nodes && !a.nodes.length) a.remove(); });
/* 這些功能要連線、要辨識套件，或是院內專用，試玩版不顯示 */
css.append(`[data-imp-btn],[data-cimp-btn],[data-guide-btn],[data-dir-btn],[data-install-btn],[data-install-banner],[data-install-card],[data-rail-row],[data-ha-only],.nap-scan,.nap-hint,.theme-hero,.theme-scene,.theme-rail,.menu-ver,.bar-ver,.ver{display:none!important}`);

/* 頁面 */
html = html.replace(/<!--[\s\S]*?-->/g, "");
html = sub(html, "<title>交班單</title>", `<title>試玩｜病房交班系統</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'">
<meta name="referrer" content="no-referrer">`, "標題");
html = sub(html, /<link rel="manifest"[^>]*>\n/, "", "manifest");
html = sub(html, /<link rel="icon"[^>]*>\n<link rel="apple-touch-icon"[^>]*>/, '<link rel="icon" href="../../favicon.svg" type="image/svg+xml">', "圖示");
html = sub(html, /<div class="menu-h">私人主題<\/div>[\s\S]*?(?=<label class="menu-sw" data-rail-row>)/g, "", "主題選單", 2);
html = sub(html, /<label class="menu-sel" data-ha-only>.*?<\/label>/g, "", "側邊角色選單", 2);
html = sub(html, "PLUS ULTRA!", "", "主題標語", 2);
html = sub(html, /<button class="menu-item" type="button" data-dir-btn[^>]*>.*?<\/button>/g, "", "通訊錄", 4);
html = sub(html, /[A-Z]{2} 活動總表/g, "活動總表", "科別名稱");
html = html.replace(/\s*title="[^"]*活動總表[^"]*"/g, "");
html = sub(html, /<script src="vendor\/qrcode\.js"><\/script>\n<script src="config\.js"><\/script>\n<script src="scrypt\.js"><\/script>/, "", "外部程式");

const js = s => esbuild.transformSync(wards(s), { minify: true, charset: "utf8", legalComments: "none", target: "es2020" }).code;
const files = {
  "index.html": wards(html).replace(/\n\s*\n+/g, "\n"),
  "app.js": js("window.HANDOFF_API=location.origin;window.HANDOFF_API_DIRECT='';\n" + app),
  "demo.js": js(demo),
  "theme.js": js(theme),
  "styles.css": esbuild.transformSync(css.toString(), { loader: "css", minify: true, charset: "utf8", legalComments: "none" }).code,
};
/* 最後把關：真實病房代碼、正式網址、多餘配色都不能出現 */
const bad = [...codes.filter(c => /\d/.test(c)).map(c => new RegExp(`(?<![0-9A-Za-z])0?${c}(?![A-Za-z])`)), /onrender|pages\.dev|themes\//, /data-palette[\^*$~|]?=\\?"?(?!coffee|blue|auto)[a-z]/];
for (const [f, s] of Object.entries(files)) for (const b of bad) { const m = s.match(b); if (m) throw Error(`${f} 還有不該公開的內容：${s.slice(Math.max(0, m.index - 40), m.index + 40)}`); }
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const [f, s] of Object.entries(files)) { fs.writeFileSync(path.join(out, f), s); console.log(f, Math.round(s.length / 1024) + "k"); }
