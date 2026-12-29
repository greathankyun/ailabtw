// 產生 /styles/ 的所有頁面。改內容：styles.json（風格）、learn.html（教學），再執行 node tools/styles/build.mjs
// 只收錄 img/styles/ 已經有圖的風格，沒有圖的不會出現。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, "../..");
const SITE = "https://ailabtw.pages.dev/", out = path.join(root, "styles");
const { categories, styles: raw } = JSON.parse(fs.readFileSync(path.join(here, "styles.json"), "utf8"));
const has = (s) => ["", "thumb/"].every((d) => fs.existsSync(path.join(root, "img/styles", d, s + ".webp")));
if (!has("original")) throw new Error("缺 img/styles/original.webp");
const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]));
const styles = raw.filter((s) => has(s.slug)).map((s) => ({ ...s, catName: catName[s.cat] }));
const missing = raw.filter((s) => !has(s.slug)).map((s) => s.slug);
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const uses = [...new Set(styles.flatMap((s) => s.good))];
const data = (up, current) => `<script type="application/json" id="stData">${JSON.stringify({ img: up + "img/styles/", current, styles: (up === "../" ? styles : styles.filter((s) => s.slug === current)).map(({ slug, name, en, look, good, prompt, catName }) => ({ slug, name, en, look, good, prompt, catName })) }).replace(/</g, "\\u003c")}</script>`;

const page = ({ up, title, desc, url, img, cls, body, scripts }) => `<!doctype html>
<html lang="zh-Hant">
<head>
<!-- 這頁由 tools/styles/build.mjs 產生，不要直接改 -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(title)}｜AI造物所</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${SITE + url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE + url}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:image" content="${SITE + img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}favicon-180.png">
<script>try{if(localStorage.getItem("ailab-theme")==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700&family=JetBrains+Mono:wght@500;700&family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/site.css">
<link rel="stylesheet" href="${up}assets/styles.css">
</head>
<body>
<script src="${up}assets/layout.js" data-page="styles"></script>
<main class="${cls}">
${body}
</main>
<script src="${up}site.js"></script>
<script src="${up}assets/main.js"></script>
${scripts || ""}
</body>
</html>
`;
const write = (p, html) => { fs.mkdirSync(path.join(out, p), { recursive: true }); fs.writeFileSync(path.join(out, p, "index.html"), html); };
const thumbs = (list, up, link) => `<ul class="set">${list.map((s) => `<li><a href="${link(s)}" data-slug="${s.slug}"><img src="${up}img/styles/thumb/${s.slug}.webp" alt="" width="400" height="300" loading="lazy">${e(s.name)}</a></li>`).join("")}</ul>`;
const compare = (up, s) => `<div class="cmp" id="cmp">
  <img id="imgRight" src="${up}img/styles/${s.slug}.webp" alt="${e(s.name)}風格的橘貓拉麵師傅" width="1200" height="900" fetchpriority="high">
  <img class="left" id="imgLeft" src="${up}img/styles/original.webp" alt="" width="1200" height="900">
  <span class="lb a" id="lbLeft">原圖</span><span class="lb b" id="lbRight">${e(s.name)}</span>
  <span class="knob" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5"/></svg></span>
  <input type="range" id="cmpRange" min="0" max="100" value="50" aria-label="左右拖拉，比較兩張圖">
</div>`;
const maker = `<div class="maker">
  <label for="subject">你想畫什麼？</label>
  <input type="text" id="subject" placeholder="例：一隻戴頭巾的橘貓，在夜晚的麵攤撈麵" autocomplete="off">
  <div class="mode"><label><input type="radio" name="mode" value="new" checked>畫一張新的</label><label><input type="radio" name="mode" value="photo">改我上傳的照片</label></div>
  <pre id="promptText" tabindex="0" aria-label="提示詞"></pre>
  <div class="go"><button class="btn ink" type="button" id="copyBtn" aria-live="polite">複製提示詞</button><span class="fine" style="margin:0">貼到 ChatGPT、Gemini 等可以生圖的工具</span></div>
</div>`;

fs.rmSync(out, { recursive: true, force: true });
const first = styles.find((s) => s.slug === "temple-painting") || styles[0], n = styles.length;
write("", page({
  up: "../", cls: "index", title: "AI 圖片風格大全", url: "styles/", img: "img/styles/original.webp",
  desc: `${n} 種 AI 圖片風格，用同一隻橘貓示範。左右拖拉看差別，輸入主題就能複製提示詞。`,
  body: `<div class="wrap st-top"><h1>AI 圖片風格大全</h1><p>同一隻橘貓，${n} 種畫法。點一種風格，左右拖拉看差別，再把提示詞複製走。</p></div>
<div class="wrap bench">
  <div class="desk" id="desk">
    ${compare("../", first)}
    <div class="pick"><h2><span id="curName">${e(first.name)}</span><span class="en" id="curEn">${e(first.en)}</span></h2>
      <div class="links"><button class="tlink plain" type="button" id="pin">固定在左邊，和別種比</button><a class="tlink plain" id="curPage" href="${first.slug}/">用途與修法 →</a></div></div>
    <p class="look" id="curLook">${e(first.look.join("、"))}</p>
    ${maker}
  </div>
  <div>
    <div class="find"><input type="search" id="q" placeholder="找風格：水彩、像素、Clay…" aria-label="搜尋風格">
      <div class="uses" id="uses" role="group" aria-label="用途"><button type="button" data-use="" aria-pressed="true">全部</button>${uses.map((u) => `<button type="button" data-use="${e(u)}" aria-pressed="false">${e(u)}</button>`).join("")}</div></div>
    <div class="wall" id="wall">${categories.map((c) => { const l = styles.filter((s) => s.cat === c.id); return l.length ? `<div class="grp"><h3>${e(c.name)}</h3>${thumbs(l, "../", (s) => s.slug + "/")}</div>` : ""; }).join("\n")}
    <p class="none" id="none" hidden>找不到這種風格。可以到 <a href="../lab/#wish">許願池</a> 告訴我們想看哪一種。</p></div>
  </div>
</div>
<div class="wrap st-more"><div class="cols">
  <div><h2>想自己寫出風格</h2><p>八個短單元：拆解風格、照片換風格、做一整組圖，還有商用前要檢查的事。</p><a class="tlink" href="learn/">看教學 →</a></div>
  <form data-join novalidate><h2>有新風格時通知我</h2><p>新風格和造物週報會寄到你的信箱，隨時可以退訂。</p>
    <input type="checkbox" name="want" value="風格大全新風格" checked hidden>
    <div class="field"><input type="email" name="email" placeholder="你的 Email" autocomplete="email" required aria-label="Email"><button class="btn" type="submit">加入名單</button></div>
    <div class="result" aria-live="polite"></div></form>
</div></div>`,
  scripts: `${data("../", first.slug)}\n<script src="../assets/styles.js"></script>`
}));

for (const s of styles) {
  const kin = styles.filter((x) => x.cat === s.cat && x !== s), i = styles.indexOf(s);
  const extra = [7, 13, 19, 29, 37].map((k) => styles[(i + k) % n]).filter((x, k, a) => x !== s && !kin.includes(x) && a.indexOf(x) === k);
  write(s.slug, page({
    up: "../../", cls: "one", title: `${s.name}風格的 AI 圖片提示詞`, url: `styles/${s.slug}/`, img: `img/styles/${s.slug}.webp`,
    desc: `${s.name}（${s.en}）的特徵：${s.look.join("、")}。附可複製的提示詞、適合用途、常見失敗和修法。`,
    body: `<div class="wrap"><a class="tlink plain" href="../#${s.slug}">← 所有風格</a>
<h1>${e(s.name)}<span class="en">${e(s.en)}</span></h1>
<div class="bench"><div>${compare("../../", s)}
${maker}</div>
<div><dl class="facts"><div><dt>特徵</dt><dd>${e(s.look.join("、"))}</dd></div><div><dt>適合</dt><dd>${e(s.good.join("、"))}</dd></div><div><dt>不適合</dt><dd>${e(s.bad)}</dd></div><div><dt>常見失敗</dt><dd>${e(s.fail)}</dd></div><div><dt>怎麼修</dt><dd>${e(s.fix)}</dd></div><div><dt>英文提示詞</dt><dd lang="en">${e(s.promptEn)}</dd></div></dl></div></div></div>
<div class="wrap kin wall"><h2>接著看</h2>${thumbs([...kin, ...extra].slice(0, 6), "../../", (x) => `../${x.slug}/`)}</div>`,
    scripts: `${data("../../", s.slug)}\n<script src="../../assets/styles.js"></script>`
  }));
}

const learn = fs.readFileSync(path.join(here, "learn.html"), "utf8");
const toc = [...learn.matchAll(/<section id="([^"]+)"><h2>(.*?)<\/h2>/g)].map((m) => `<a href="#${m[1]}">${m[2]}</a>`).join("");
write("learn", page({
  up: "../../", cls: "", title: "AI 圖片風格教學", url: "styles/learn/", img: "img/styles/original.webp",
  desc: "八個短單元，學會拆解風格、照片換風格、做一整組圖，以及商用前要檢查的事。",
  body: `<div class="wrap st-top"><a class="tlink plain" href="../">← 所有風格</a><h1>自己寫出想要的風格</h1><p>八個短單元，不用照順序看。範例都可以直接複製去改。</p></div>
<div class="wrap lesson" style="padding-top:24px"><nav aria-label="單元">${toc}</nav><div>${learn}</div></div>`
}));

const urls = ["", "works/", "works/starvoyager/", "works/handoff/", "guides/", "guides/claude-codex/", "lab/", "services/", "about/", "contact/", "styles/", "styles/learn/", ...styles.map((s) => `styles/${s.slug}/`)];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE + u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`完成 ${n} 種風格。` + (missing.length ? `還沒有圖：${missing.join("、")}` : ""));
