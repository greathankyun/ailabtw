/* 版面風格大全：換版面、試改文字和顏色、組提示詞、匯出 HTML。資料在 LAYOUTS，畫面在 layouts/demo/ */
(function () {
  var LAYOUTS = [
    { id: "zoom", name: "穿越鏡頭", en: "Scroll-through depth", how: "往下捲，鏡頭就往畫面深處飛", good: "作品發表、活動、品牌故事", bad: "要快速查資料的網站", key: "#FFB84D",
      p: ["整頁是一條往深處走的隧道，不是往下排的區塊。用一個固定在畫面上的舞台（position: sticky、perspective 約 900px），外層高度約 900vh，把捲動距離換成鏡頭前進的距離。", "圖片散在左右兩側不同深度，稍微轉向中間。鏡頭靠近時圖片放大，擦過畫面邊緣後淡出。中間留給文字，一次只出現一句。", "依序出現：大標題、兩到三張圖、一句介紹、再幾張圖、重點清單、結尾資訊。", "鏡頭移動要有一點慣性，滑鼠移動時畫面輕微偏移。背景用很深的單色，讓圖片發亮。"], m: "手機保留同樣效果，圖片寬度約 84vw。" },
    { id: "scroll", name: "直排卷軸", en: "Vertical-text scroll", how: "中文直排，從右往左展開", good: "餐廳、茶、展覽、文學", bad: "英文或數字很多的內容", key: "#C8371F",
      p: ["整頁是一幅橫向展開的卷軸，高度固定等於螢幕。文字用 writing-mode: vertical-rl 直排，從最右邊開始，往左讀。", "滑鼠滾輪往下時，畫面往左移動；也能用滑鼠拖曳和方向鍵。底部放一條細進度線。", "開場佔滿一個螢幕：直排大標題在右，主圖從左邊淡入。接著是文字、整面高的圖、深色底的項目區（每個項目像一塊掛著的木牌，輕輕搖晃）、另一張圖、結尾。", "用一種古典明體，底色選淡灰綠色紙感，深藍文字，主色只用在印章和進度線。"], m: "手機開場把圖片移到下半部，標題放上方。" },
    { id: "desk", name: "桌面視窗", en: "Desktop OS", how: "網站做成一台舊電腦，視窗能拖能關", good: "個人網站、作品集、遊戲", bad: "嚴肅的公司或政府網站", key: "#3B2FB8",
      p: ["整個網站做成一台 90 年代電腦的桌面，不捲動。背景是一張全螢幕的圖，內容都放在視窗裡。", "四個視窗：歡迎（大標題和一顆按鈕）、相簿（上一張、下一張）、清單（表格，滑過整列變色）、時鐘（顯示現在是否營業）。", "視窗可以拖曳、關閉、點一下移到最前面。右上角有桌面圖示可以重新打開，底部工作列列出所有視窗，並有一顆「排整齊」按鈕。", "外框用灰色和 2px 立體邊線，直角，不用圓角和模糊陰影。使用中的視窗標題列才用主色。"], m: "手機把視窗縮小並上下錯開，仍然能拖曳。" },
    { id: "canvas", name: "無限畫布", en: "Infinite canvas", how: "往任何方向拖都沒有盡頭", good: "攝影、插畫、商品型錄", bad: "有固定閱讀順序的內容", key: "#1537FF",
      p: ["整頁是一張可以往上下左右無限拖曳的畫布，沒有捲軸。把一塊 12 欄 10 列的拼貼版面往四邊重複，移出畫面的磚塊從另一側接回來。", "磚塊大小不一、緊密相鄰，間距 12px：多數是圖片，中間最大的一塊只放大標題，另外有一塊黑底清單和一塊主色底的資訊。", "拖曳放手後有慣性，也支援滾輪和方向鍵。點圖片放大，再點一下關閉；拖曳時不能誤觸放大。", "底色用很淺的冷灰，直角，不加陰影。"], m: "手機把整塊版面縮到約四成，用手指拖。" },
    { id: "news", name: "報紙頭版", en: "Newspaper front page", how: "老中文報紙的直排頭條", good: "電子報、活動公告、品牌故事", bad: "圖片很少又字數很少的頁面", key: "#B3151B",
      p: ["整頁是一張老中文報紙的頭版。右側是黑底白字的直排報頭，旁邊是整欄高的直排大標題，再往左是主照片和文章。", "所有區塊用 1px 黑線隔開，最外面是雙線框，沒有留白的縫隙，也沒有圓角和陰影。用 CSS Grid 排成大小不同的格子。", "內文用 writing-mode: vertical-rl 直排，清單用橫排加點線。左下角放一塊主色底的小廣告。報頭下方顯示今天的日期。", "照片全部轉成高對比黑白，主色只出現在副標和小廣告。字體用粗明體。"], m: "手機把報頭和大標題並排放在最上面，其他區塊改成單欄。" },
    { id: "ring", name: "旋轉展台", en: "3D ring", how: "圖卡繞著標題轉，前後穿插", good: "新品、菜單、作品精選", bad: "超過十五件的大量商品", key: "#D8F24B",
      p: ["整頁只有一個畫面，不捲動。十張直式圖卡圍成一個 3D 圓環慢慢旋轉，巨大的單行標題站在圓環中間。", "圖卡轉到後面時在標題後方並變暗，轉到前面時蓋過標題。做法是同一圈卡片分成前後兩層，標題夾在中間。", "可以左右拖曳，放手後有慣性，再慢慢回到自動旋轉。左下角即時顯示最前面那張卡的名稱和說明。", "背景接近黑色，標題用主色，字級自動縮放到剛好一行。"], m: "手機圖卡寬度約 34vw，其他相同。" }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var DEF = { name: "橘貓麵舖", title: "半夜也有一碗熱的" }, cur, frame = $("lyFrame"), box = $("lyBox"), dev = innerWidth < 700 ? "m" : "d";
  var f = { name: $("lyName"), title: $("lyTitle"), key: $("lyKey"), topic: $("lyTopic") }, keyTouched = false;
  function val(k) { return f[k].value.trim() || DEF[k]; }

  // 預覽固定用真實寬度排版，再縮放到框裡
  function fit() {
    var w = box.clientWidth, pw = dev === "m" ? 390 : 1280, ph = dev === "m" ? 780 : 800, k = dev === "m" ? Math.min(1, w / pw, box.clientHeight / ph) : w / pw;
    box.className = "ly-box " + dev;
    if (dev === "d") k = w / pw; else k = Math.min(1, w / pw, box.clientHeight / ph);
    frame.style.width = pw + "px"; frame.style.height = ph + "px"; frame.style.transform = "translateX(" + (dev === "m" ? (w - pw * k) / 2 : 0) + "px) scale(" + k + ")";
  }
  function paint(doc) {
    if (!doc || !doc.documentElement) return;
    ["name", "title"].forEach(function (k) { doc.querySelectorAll("[data-f=" + k + "]").forEach(function (e) { if (e.textContent !== val(k)) e.textContent = val(k); }); });
    doc.documentElement.style.setProperty("--key", f.key.value);
  }
  function prompt() {
    var topic = f.topic.value.trim();
    return "幫我做一個網頁，版面用「" + cur.name + "」（" + cur.en + "）。\n\n網站主題：" + (topic || "【寫你的主題，例如：手沖咖啡店】") + "\n名稱：" + (f.name.value.trim() || "【你的名稱】") + "\n大標題：" + (f.title.value.trim() || "【你的大標題】") + "\n主色：" + f.key.value +
      "\n\n版面：\n" + cur.p.map(function (t, i) { return (i + 1) + ". " + t; }).join("\n") + "\n\n手機：" + cur.m +
      "\n\n要求：\n- 做成一個可以直接打開的 HTML 檔，CSS 和 JavaScript 都寫在裡面，不用框架。\n- 內容依主題寫成繁體中文，不要用假字。圖片先用色塊佔位，並標出建議尺寸。\n- 鍵盤也能操作；使用者關閉動態效果時，停掉自動播放的動畫。\n- 在 375px 和 1280px 寬都不能破版，文字不能被圖片蓋到看不清楚。\n- 不要加漸層按鈕、圓角卡片三欄、表情符號圖示這些常見的模板元素。";
  }
  function update() { $("lyPrompt").textContent = prompt(); paint(frame.contentDocument); }
  function pick(id, push) {
    cur = LAYOUTS.filter(function (l) { return l.id === id; })[0] || LAYOUTS[0];
    if (!keyTouched) f.key.value = cur.key;
    document.querySelectorAll("#lyList a").forEach(function (a) { if (a.dataset.id === cur.id) { a.setAttribute("aria-current", "true"); if (push) a.parentNode.parentNode.scrollTo({ left: a.offsetLeft - 40, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    $("lyCur").textContent = cur.name; $("lyHow").textContent = cur.how + "。"; $("lyGood").textContent = cur.good; $("lyBad").textContent = cur.bad;
    frame.title = cur.name + "的預覽"; frame.contentWindow.location.replace(new URL("demo/" + cur.id + ".html", location.href.split("#")[0]).href);
    if (push) history.replaceState(null, "", "#" + cur.id);
    update();
  }
  function html() {
    var url = new URL("demo/" + cur.id + ".html", location.href.split("#")[0]).href;
    return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, "text/html"); paint(d); d.title = val("name");
      // 圖片換成完整網址，存到自己電腦也看得到
      return "<!doctype html>\n" + d.documentElement.outerHTML.replace(/\.\.\/\.\.\/img\//g, new URL("../img/", location.href.split("#")[0]).href);
    });
  }
  function done(b, t) { var o = b.dataset.o || (b.dataset.o = b.textContent); b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = o; }, 1800); }

  $("lyList").innerHTML = LAYOUTS.map(function (l) { return '<li><a href="#' + l.id + '" data-id="' + l.id + '"><img src="../img/layouts/' + l.id + '.webp" alt="" width="640" height="400"><b>' + l.name + "</b></a></li>"; }).join("");
  $("lyList").addEventListener("click", function (e) { var a = e.target.closest("a"); if (a) { e.preventDefault(); pick(a.dataset.id, true); } });
  frame.addEventListener("load", function () { paint(frame.contentDocument); });
  f.key.addEventListener("input", function () { keyTouched = true; });
  Object.keys(f).forEach(function (k) { f[k].addEventListener("input", update); });
  document.querySelectorAll("[data-dev]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.dev === dev); b.onclick = function () { dev = b.dataset.dev; document.querySelectorAll("[data-dev]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); fit(); }; });
  $("lyFull").onclick = function () { (box.requestFullscreen ? box.requestFullscreen() : Promise.reject()).catch(function () { window.open("demo/" + cur.id + ".html", "_blank"); }); };
  $("lyCopy").onclick = function () { var b = this; navigator.clipboard.writeText(prompt()).then(function () { done(b, "已複製"); }, function () { var r = document.createRange(); r.selectNodeContents($("lyPrompt")); getSelection().removeAllRanges(); getSelection().addRange(r); done(b, "已選取，請按 Ctrl+C"); }); };
  $("lyDown").onclick = function () { var b = this; html().then(function (t) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/html" })); a.download = cur.id + ".html"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); done(b, "已下載"); }).catch(function () { done(b, "下載失敗，再試一次"); }); };
  addEventListener("resize", fit); document.addEventListener("fullscreenchange", function () { setTimeout(fit, 60); });
  addEventListener("hashchange", function () { pick(location.hash.slice(1)); });
  fit(); pick(location.hash.slice(1));
})();
