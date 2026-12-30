// 產生 /styles/ 的所有頁面。改內容：styles.json（風格）、learn.html（教學），再執行 node tools/styles/build.mjs
// 圖庫（library.json＋img/styles/lib/）是另外收錄的公開授權風格，出處寫在 /styles/library/ 頁尾。
// 只收錄 img/styles/ 已經有圖的風格，沒有圖的不會出現。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, "../..");
const SITE = "https://ailabtw.pages.dev/", out = path.join(root, "styles");
const { categories, styles: raw } = JSON.parse(fs.readFileSync(path.join(here, "styles.json"), "utf8"));
const lib = JSON.parse(fs.readFileSync(path.join(here, "library.json"), "utf8"));
const has = (s) => ["", "thumb/"].every((d) => fs.existsSync(path.join(root, "img/styles", d, s + ".webp")));
if (!has("original")) throw new Error("缺 img/styles/original.webp");
const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]));
const styles = raw.filter((s) => has(s.slug)).map((s) => ({ ...s, catName: catName[s.cat] }));
// 示範原圖也是一種風格，排在最前面
styles.sort((a, b) => (b.slug === "original") - (a.slug === "original"));
categories.sort((a, b) => (b.id === styles[0].cat) - (a.id === styles[0].cat));
const missing = raw.filter((s) => !has(s.slug)).map((s) => s.slug);
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const uses = [...new Set(styles.flatMap((s) => s.good))];
const data = (up, current) => `<script type="application/json" id="stData">${JSON.stringify({ img: up + "img/styles/", current, styles: styles.map(({ slug, name, en, look, good, prompt, catName, full, fullEn }) => ({ slug, name, en, look, good, prompt, catName, full, fullEn })) }).replace(/</g, "\\u003c")}</script>`;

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
<script src="${up}assets/layout.js" data-page="toolbox"></script>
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
const tabs = (up, on) => `<nav class="tabs" aria-label="風格大全"><div class="wrap">${[["", `同主角比較 ${styles.length}`], ["library/", `風格圖庫 ${lib.styles.length.toLocaleString("en")}`], ["maker/", "提示詞產生器"], ["learn/", "教學"]].map(([u, t]) => `<a href="${up}styles/${u}"${u === on ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div></nav><script>(function(a){if(a)a.parentNode.scrollLeft=a.offsetLeft-24})(document.querySelector(".tabs [aria-current]"))</script>`;
const modes = `<div class="modes"><div role="group" aria-label="看圖方式"><button type="button" data-view="drag" aria-pressed="true">拖拉比較</button><button type="button" data-view="side" aria-pressed="false">並排完整圖</button></div><button type="button" id="zoomBtn">放大看完整圖</button></div>`;
const orig = (() => { const o = styles.find((s) => s.slug === "original"); return `<details class="orig" id="orig"><summary>示範原圖（柔光 3D 動畫）的完整提示詞</summary>
  <p><b>${e(o.name)}</b>（${e(o.en)}）：${e(o.look.join("、"))}。每次生成的構圖和表情會有一點不同。</p>
  <pre id="origZh">${e(o.full)}</pre><button class="btn sm" type="button" data-copy="origZh">複製中文</button>
  <pre id="origEn" lang="en">${e(o.fullEn)}</pre><button class="btn sm" type="button" data-copy="origEn">複製英文</button></details>`; })();
// 比較區：拖拉（兩張）和並排（一到六張）。單一風格頁用選單換左邊，總覽頁用圖牆勾選
const compare = (up, s, l) => `<div id="shots"><div class="cmp" id="cmp">
  <img id="imgRight" src="${up}img/styles/${s.slug}.webp" alt="${e(s.name)}風格的橘貓拉麵師傅" width="1200" height="900" fetchpriority="high">
  <img class="left" id="imgLeft" src="${up}img/styles/${l.slug}.webp" alt="" width="1200" height="900">
  <span class="lb a" id="lbLeft">${e(l.name)}</span><span class="lb b" id="lbRight">${e(s.name)}</span>
  <span class="knob" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5"/></svg></span>
  <input type="range" id="cmpRange" min="0" max="100" value="50" aria-label="左右拖拉，比較兩張圖">
</div>
<div class="grid" id="grid" hidden></div></div>
${modes}`;
const leftFor = (s) => styles.find((x) => x.slug === (s.slug === "original" ? "watercolor" : "original"));
const leftPick = (s) => `<label class="vs">和哪種比<select id="leftSel">${categories.map((c) => { const l = styles.filter((x) => x.cat === c.id && x !== s); return l.length ? `<optgroup label="${e(c.name)}">${l.map((x) => `<option value="${x.slug}"${x === leftFor(s) ? " selected" : ""}>${e(x.name)}</option>`).join("")}</optgroup>` : ""; }).join("")}</select></label><a class="tlink" href="../#${leftFor(s).slug},${s.slug}" id="moreCmp">選更多張一起比 →</a>`;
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
  desc: `${n} 種 AI 圖片風格，用同一隻橘貓示範。自己選幾種一起比，輸入主題就能複製提示詞。`,
  body: `${tabs("../", "")}<div class="wrap st-top"><h1>AI 圖片風格大全</h1><p>同一隻橘貓，${n} 種畫法。勾幾種放在一起比，再把喜歡的提示詞複製走。想找更多，<a href="library/">圖庫還有 ${lib.styles.length.toLocaleString("en")} 種</a>。</p></div>
<div class="wrap bench">
  <div class="desk" id="desk">
    ${compare("../", first, leftFor(first))}
    <div class="tray"><p id="trayMsg" aria-live="polite"></p><ul id="tray"></ul></div>
    <div class="pick"><h2><span id="curName">${e(first.name)}</span><span class="en" id="curEn">${e(first.en)}</span></h2>
      <div class="links"><a class="tlink plain" id="curPage" href="${first.slug}/">用途與修法 →</a></div></div>
    <p class="look" id="curLook">${e(first.look.join("、"))}</p>
    ${maker}
    ${orig}
  </div>
  <div>
    <div class="find"><input type="search" id="q" placeholder="找風格：水彩、像素、Clay…" aria-label="搜尋風格">
      <div class="uses" id="uses" role="group" aria-label="用途"><button type="button" data-use="" aria-pressed="true">全部</button>${uses.map((u) => `<button type="button" data-use="${e(u)}" aria-pressed="false">${e(u)}</button>`).join("")}</div></div>
    <div class="wall" id="wall">${categories.map((c) => { const l = styles.filter((s) => s.cat === c.id); return l.length ? `<div class="grp"><h3>${e(c.name)}</h3>${thumbs(l, "../", (s) => s.slug + "/")}</div>` : ""; }).join("\n")}
    <p class="none" id="none" hidden>找不到這種風格。到 <a href="library/" id="libLink">風格圖庫</a> 找找看。</p></div>
  </div>
</div>
<div class="cmpbar" id="cmpbar" hidden><span id="barMsg"></span><button class="btn" type="button" id="barGo">看比較</button></div>
<div class="wrap st-more"><div class="cols">
  <div><h2>想自己寫出風格</h2><p>八個短單元：拆解風格、照片換風格、做一整組圖，還有商用前要檢查的事。</p><a class="tlink" href="learn/">看教學 →</a></div>
  <form data-join novalidate><h2>有新風格時通知我</h2><p>新風格和造物週報會寄到你的信箱，隨時可以退訂。</p>
    <input type="checkbox" name="want" value="風格大全新風格" checked hidden>
    <div class="field"><input type="email" name="email" placeholder="你的 Email" autocomplete="email" required aria-label="Email"><button class="btn" type="submit">加入名單</button></div>
    <div class="result" aria-live="polite"></div></form>
</div></div>`,
  scripts: `${data("../", first.slug)}\n<script src="../assets/style-tools.js"></script><script src="../assets/styles.js"></script>`
}));

for (const s of styles) {
  const kin = styles.filter((x) => x.cat === s.cat && x !== s), i = styles.indexOf(s);
  const extra = [7, 13, 19, 29, 37].map((k) => styles[(i + k) % n]).filter((x, k, a) => x !== s && !kin.includes(x) && a.indexOf(x) === k);
  write(s.slug, page({
    up: "../../", cls: "one", title: `${s.name}風格的 AI 圖片提示詞`, url: `styles/${s.slug}/`, img: `img/styles/${s.slug}.webp`,
    desc: `${s.name}（${s.en}）的特徵：${s.look.join("、")}。附可複製的提示詞、適合用途、常見失敗和修法。`,
    body: `${tabs("../../", null)}<div class="wrap"><a class="tlink plain" href="../#${s.slug}">← 所有風格</a>
<h1>${e(s.name)}<span class="en">${e(s.en)}</span></h1>
<div class="bench"><div>${compare("../../", s, leftFor(s))}
<div class="vsrow">${leftPick(s)}</div>
${maker}</div>
<div><dl class="facts"><div><dt>特徵</dt><dd>${e(s.look.join("、"))}</dd></div><div><dt>適合</dt><dd>${e(s.good.join("、"))}</dd></div><div><dt>不適合</dt><dd>${e(s.bad)}</dd></div><div><dt>常見失敗</dt><dd>${e(s.fail)}</dd></div><div><dt>怎麼修</dt><dd>${e(s.fix)}</dd></div><div><dt>英文提示詞</dt><dd lang="en">${e(s.promptEn)}</dd></div></dl>${s.slug === "original" ? orig.replace("<details", "<details open") : ""}</div></div></div>
<div class="wrap kin wall"><h2>接著看</h2>${thumbs([...kin, ...extra].slice(0, 6), "../../", (x) => `../${x.slug}/`)}</div>`,
    scripts: `${data("../../", s.slug)}\n<script src="../../assets/style-tools.js"></script><script src="../../assets/styles.js"></script>`
  }));
}

const learn = fs.readFileSync(path.join(here, "learn.html"), "utf8");
const toc = [...learn.matchAll(/<section id="([^"]+)"><h2>(.*?)<\/h2>/g)].map((m) => `<a href="#${m[1]}">${m[2]}</a>`).join("");
write("learn", page({
  up: "../../", cls: "", title: "AI 圖片風格教學", url: "styles/learn/", img: "img/styles/original.webp",
  desc: "八個短單元，學會拆解風格、照片換風格、做一整組圖，以及商用前要檢查的事。",
  body: `${tabs("../../", "learn/")}<div class="wrap st-top"><h1>自己寫出想要的風格</h1><p>八個短單元，不用照順序看。範例都可以直接複製去改。</p></div>
<div class="wrap lesson" style="padding-top:24px"><nav aria-label="單元">${toc}</nav><div>${learn}</div></div>`
}));

const strip = (l) => `<span class="strip">${l.map((x) => `<img src="../img/styles/${x}.webp" alt="" loading="lazy" width="480" height="270">`).join("")}</span>`;
const toolbox = [
  ["webstyles/", "網頁風格大全", "同一家麵店做成 60 種網頁風格。可以試玩、試改，再複製提示詞或下載 HTML。", ["../webstyles/risoweb", "../webstyles/signage", "../webstyles/desk", "../webstyles/tarot"]],
  ["styles/", "AI 圖片風格大全", `同一隻橘貓畫成 ${styles.length} 種風格，自己選幾種放在一起比。`, ["thumb/original", "thumb/watercolor", "thumb/temple-painting", "thumb/clay"]],
  ["styles/library/", "風格圖庫", `${lib.styles.length.toLocaleString("en")} 種風格，附範例圖和提示詞，中英文都能搜。`, ["lib/neon-sign", "lib/synthwave", "lib/kintsugi", "lib/pumpkin-carving"]],
  ["styles/maker/", "提示詞產生器", "填主題、看圖挑風格，馬上有完整的中文或英文提示詞。", ["thumb/needle-felt", "thumb/ukiyo-e", "thumb/pixel-16bit", "thumb/risograph"]],
  ["styles/learn/", "圖片風格教學", "八個短單元，學會拆解風格、照片換風格、做一整組圖。", ["thumb/pencil-sketch", "thumb/impasto-oil", "thumb/layered-papercut", "thumb/blueprint"]]
];
fs.mkdirSync(path.join(root, "toolbox"), { recursive: true });
fs.writeFileSync(path.join(root, "toolbox/index.html"), page({
  up: "../", cls: "tb", title: "實用工具", url: "toolbox/", img: "img/styles/original.webp", desc: "AI造物所的免費工具：網頁版面、圖片風格、風格圖庫、提示詞產生器。",
  body: `<div class="page-head"><div class="wrap"><h1>實用工具</h1><p>打開就能用，不用註冊。</p></div></div>
<div class="wrap tb-list">${toolbox.map(([u, t, d, l]) => `<a href="../${u}"><span class="tx"><b>${t}</b><span>${d}</span></span>${strip(l)}</a>`).join("")}</div>`
}));
// 圖庫與提示詞產生器：資料放 styles/data.json，兩頁共用
const N = lib.styles.length.toLocaleString("en"), all = (lib.styles.length + n).toLocaleString("en");
fs.writeFileSync(path.join(out, "data.json"), JSON.stringify({ cats: lib.cats, own: styles.map((s) => ({ s: s.slug, z: s.name, e: s.en, p: s.promptEn, t: s.prompt, c: s.cat })), lib: lib.styles }));
const tool = '<script src="../../assets/style-tools.js"></script>';
write("library", page({
  up: "../../", cls: "lib", title: `風格圖庫：${N} 種 AI 圖片風格`, url: "styles/library/", img: "img/styles/original.webp",
  desc: `${N} 種圖片風格，每種都有範例圖、中英文名稱和可複製的提示詞。`,
  body: `${tabs("../../", "library/")}<div class="wrap st-top"><h1>風格圖庫</h1><p>${N} 種風格，中英文都能搜。點圖看完整圖和提示詞。</p></div>
<div class="wrap"><div class="find"><input type="search" id="q" placeholder="找風格：刺繡、底片、Bauhaus…" aria-label="搜尋風格"><div class="uses" id="cats" role="group" aria-label="類別"></div></div>
<p class="count" id="count" aria-live="polite"></p><ul class="shelf" id="shelf"></ul><div class="more"><button class="btn" type="button" id="moreBtn" hidden>再看一些</button></div>
<p class="none" id="none" hidden>找不到。換個說法或用英文試試，也可以到 <a href="../../lab/#wish">許願池</a> 告訴我們。</p></div>
<div class="wrap st-more"><div class="cols"><div><h2>GitHub 上熱門的提示詞庫</h2><p>這幾個收的多半是整段的完整提示詞，題材很廣。使用前看一下各自的授權。</p><ul class="links">
<li><a href="https://github.com/freestylefly/awesome-gpt-image-2" target="_blank" rel="noopener">awesome-gpt-image-2</a>：案例和填空模板，有中文</li>
<li><a href="https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts" target="_blank" rel="noopener">Nano Banana Pro Prompts</a>：上萬則，有繁體中文</li>
<li><a href="https://github.com/YouMind-OpenLab/awesome-gpt-image-2" target="_blank" rel="noopener">YouMind GPT Image 2</a>：每則附圖，有繁體中文</li>
<li><a href="https://github.com/wuyoscar/GPT-Image2-Skill" target="_blank" rel="noopener">GPT-Image2-Skill</a>：提示詞圖庫加 skill</li>
<li><a href="https://github.com/VigoZhao/AI-Visual-Prompt-Cookbook" target="_blank" rel="noopener">AI Visual Prompt Cookbook</a>：海報與拼貼的設計規格</li></ul></div>
<div><h2>圖片與提示詞出處</h2><p>圖庫的範例圖和英文特徵取自 <a href="https://github.com/shihaanhussain/odysseus" target="_blank" rel="noopener">Odysseus</a>（<a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hant" target="_blank" rel="noopener">CC BY 4.0</a>），圖片由 AI 生成。我們挑選、縮小圖片、補上中文名稱，並改寫成可套用主題的提示詞。</p><p>其中 ${lib.styles.filter((s) => s.o === "c").length} 種的英文特徵取自 <a href="https://github.com/lumenastrum/clio-style-preview" target="_blank" rel="noopener">Clio Style Preview</a>（<a href="https://github.com/lumenastrum/clio-style-preview/blob/main/LICENSE" target="_blank" rel="noopener">MIT</a>，© 2026 lumenastrum）。</p><p>傳統與原住民族工藝的圖只供認識風格，不是該族群的作品。</p></div></div></div>`,
  scripts: tool
}));
const sel = (id, label) => `<label>${label}<select id="${id}"></select></label>`;
write("maker", page({
  up: "../../", cls: "mk", title: "AI 圖片提示詞產生器", url: "styles/maker/", img: "img/styles/original.webp",
  desc: `看圖挑風格，從 ${all} 種裡選一種，填主題就有完整的中文或英文提示詞。`,
  body: `${tabs("../../", "maker/")}<div class="wrap st-top"><h1>提示詞產生器</h1><p>寫下想畫的東西，看圖挑一種風格，提示詞會跟著更新。</p></div>
<div class="wrap mk-grid"><form id="mkForm" onsubmit="return false">
  <div class="mode" role="radiogroup" aria-label="要做什麼"><label><input type="radio" name="mode" value="new" checked>畫一張新的</label><label><input type="radio" name="mode" value="photo">改我上傳的照片</label></div>
  <h2><label for="subject" id="subjLabel">想畫什麼</label></h2>
  <textarea id="subject" rows="3" placeholder="例：一隻黑貓坐在咖啡館窗邊喝咖啡，窗外下雨"></textarea>
  <div class="mk-h"><h2>風格</h2><button class="tlink plain" type="button" id="dice">隨機換一種</button></div>
  <input type="search" id="q" placeholder="從 ${all} 種裡找：水彩、底片、Clay…" aria-label="搜尋風格">
  <ul class="picks" id="picks"></ul><p class="none" id="none" hidden>找不到這種風格，換個說法試試。</p>
  <h2>細節 <span class="opt">不選就讓 AI 決定</span></h2>
  <div class="opts">${sel("use", "用途")}${sel("ratio", "比例")}${sel("comp", "構圖")}${sel("light", "光線")}${sel("color", "配色")}${sel("bg", "背景")}</div>
  <label class="full">圖上要寫的字<input type="text" id="words" placeholder="留白就不放字。例：週三公休" maxlength="60"></label>
  <label class="full">不想看到的東西<input type="text" id="avoid" placeholder="例：多餘的人、太暗的背景"></label>
  <label class="chk"><input type="checkbox" id="set">做一整組 4 張，畫風一致</label>
</form>
<div class="mk-out"><img id="mkImg" src="../../img/styles/watercolor.webp" alt="" width="960" height="720"><div class="pick"><h2><span id="mkName"></span><span class="en" id="mkEn"></span></h2><button class="tlink plain" type="button" id="mkZoom">看完整圖</button></div>
  <div class="uses" id="lang" role="group" aria-label="提示詞語言"><button type="button" data-lang="zh" aria-pressed="true">中文</button><button type="button" data-lang="en" aria-pressed="false">English</button></div>
  <pre id="mkText" tabindex="0" aria-label="提示詞"></pre><p class="fine" id="mkNote"></p>
  <div class="go"><button class="btn ink" type="button" id="mkCopy" aria-live="polite">複製提示詞</button><button class="btn" type="button" id="mkReset">全部清掉</button></div></div></div>`,
  scripts: tool
}));

const urls = ["", "works/", "works/starvoyager/", "works/handoff/", "guides/", "guides/claude-codex/", "lab/", "services/", "about/", "contact/", "toolbox/", "webstyles/", "styles/", "styles/library/", "styles/maker/", "styles/learn/", ...styles.map((s) => `styles/${s.slug}/`)];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE + u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`完成 ${n} 種風格。` + (missing.length ? `還沒有圖：${missing.join("、")}` : ""));
