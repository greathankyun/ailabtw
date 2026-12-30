/* 網頁風格大全：一覽、分類、搜尋，點開後試改文字和顏色、組提示詞、下載 HTML。資料在 STYLES，畫面在 webstyles/demo/ */
(function () {
  var CATS = ["極簡秩序", "大膽搶眼", "復古年代", "台灣與東方", "材質手感", "未來動態", "生活物件"];
  var STYLES = [
    {"id": "cinema", "cat": 5, "name": "電影黑幕", "en": "Cinematic", "how": "上下黑邊、字幕、一幕一幕換", "good": "品牌故事、影片、旅宿", "bad": "商品很多的商店", "key": "#E6C48A", "p": ["第一個畫面像電影開場：全黑，中間慢慢打開成寬銀幕，露出一張滿版的夜景照片，上下留黑邊，片名用很細的明體、字距拉寬，放在正中央。", "開場區固定在畫面上約五個螢幕長。往下捲時鏡頭朝照片裡最亮的一點慢慢推近，天色跟著變暗；底部一次只出現一句對白式的字幕，下方有時間碼、進度線和第幾幕。", "後段的房價和資訊排成片尾字幕：中線對齊，左邊項目靠右、右邊內容靠左。最後回到同一張照片，只留一句話和一個細框按鈕。", "顏色只有黑、暖白和一個燈光色。沒有圓角、卡片、圖示。"], "m": "手機照樣推近，照片對準主體，字幕不小於 18px。", "as": "霧中旅館"},
    {"id": "risoweb", "cat": 4, "name": "孔版印刷", "en": "Risograph", "how": "兩色錯版、網點、疊色", "good": "小誌、展演、獨立品牌", "bad": "要呈現商品真實顏色的商店", "key": "#FF48B0", "p": ["第一個畫面是一張孔版印刷海報：兩行大到快撐滿的標題、一個大黃圓、一個去背的黑白人物。只用粉紅、藍、黃三種墨和米白紙。", "人物印兩次，粉紅一次、藍色一次，錯開十幾個像素，用 mix-blend-mode: multiply 疊出第三種顏色。照片先轉灰階，加網點，再把對比拉到最高。", "標題也錯版印兩次。整頁蓋一層很細的紙張雜點，讓墨色不均勻。", "往下是滿版粉紅的演出名單，團名跟螢幕一樣寬；時間表用粗線分隔；票價是三塊相連的色塊。"], "m": "標題在上，人物在下，票價改成上下排。", "as": "音樂祭海報"},
    {"id": "aurora", "cat": 5, "name": "極光漸層", "en": "Aurora gradient", "how": "光在黑夜裡慢慢流動", "good": "音樂、冥想、AI 產品", "bad": "印刷感的品牌", "key": "#7CFFCB", "p": ["整頁背景是一片會動的極光，用 WebGL 片段著色器畫：雜訊決定光帶的高低，往上拉出直條紋，下緣是主色，往上轉成藍和紫。不要用幾團模糊的圓代替。", "第一個畫面只有左下的超細大標題和一句說明。往下捲，極光慢慢變暗。", "放兩個真的能用的東西：一顆跟著吸氣、停住、吐氣放大縮小的光球；三條滑桿調雨聲、海浪、低鳴，聲音用 Web Audio 即時產生。", "再用一條發光曲線畫一整晚的睡眠。全頁不放照片，文字用最細的字重。"], "m": "極光照舊，滑桿和曲線改成單欄。", "as": "睡眠 App"},
    {"id": "cover", "cat": 6, "name": "雜誌封面", "en": "Magazine cover", "how": "人像滿版，刊名壓在上面", "good": "個人品牌、時尚、專訪", "bad": "沒有好照片的網站", "key": "#ffffff", "p": ["第一個畫面就是雜誌封面：滿版人像，刊名用最粗的明體橫跨整個寬度，左下是封面標題，右下是頁碼和文章名。", "往下是內頁：左邊一張滿高的局部照片停在原位，右邊是主色大標題、作者名和兩欄內文，第一個字放大下沉。", "接一張滿版特寫，左下壓一句引言。最後是目錄，每列一條細線、斜體頁碼，滑過時整列往右移。", "白底黑字，加一個從照片衣服取來的顏色。頁碼用高反差的斜體襯線字。"], "m": "封面標題放在底部，內文改成單欄。", "as": "時尚雜誌"},
    {"id": "bento", "cat": 0, "name": "便當盒格子", "en": "Bento grid", "how": "大小格子拼在一起，每格一個重點", "good": "產品介紹、個人首頁、App", "bad": "長文章", "key": "#FF5C39", "p": ["整頁是一面 12 欄的格子牆，間距 14px，圓角 22px。最大格放產品照和兩行大標題，照片往左淡出，讓文字有乾淨的底。", "每格只講一件事，做法都不同：超大數字配電量條、材質特寫、會動的聲波、克重、可以點的顏色、維修說明。不要每格都是圖示加標題加說明。", "聲波那格可以切換降噪和通透，右半邊的波形跟著變大變小。", "底色是暖黑，格子用深灰、米白，主色只給一格和按鈕。數字用緊字距的無襯線字。"], "m": "改成兩欄，主圖佔滿第一個畫面，照片放上半、標題放下半。", "as": "耳機產品頁"},
    {"id": "museum", "cat": 0, "name": "美術館展牆", "en": "Gallery wall", "how": "往右走，一件一件看作品", "good": "作品集、攝影、藝術品", "bad": "要快速比價的商店", "key": "#9A7B3F", "p": ["整頁是一面往右走的展牆，下方兩成是地板。滾輪、手指、左右鍵都能帶著往右走，有一點慣性。", "第一件作品直接站在地板上，用 mix-blend-mode: multiply 融進牆面，影子要自然。後面幾件是同一件作品的特寫，裝在白框裡掛著，大小不一。", "每件旁邊一張說明牌：短橫線、名稱、一兩句話。話要像作者自己講的，不要形容詞堆疊。", "牆是暖白色，字用細楷體，主色只用在短線、價格和底部的位置線。"], "m": "一個螢幕看一件，說明牌移到上方。", "as": "陶藝家作品"}
  ];
  var $ = function (id) { return document.getElementById(id); }, root = location.href.split("#")[0].split("?")[0];
  var cur = null, cat = -1, opened = false, dlg = $("wsTry"), box = $("wsBox"), frame = $("wsFrame"), dev = innerWidth < 800 ? "m" : "d";
  var f = { name: $("wsName"), title: $("wsTitle"), key: $("wsKey"), topic: $("wsTopic") };
  function shown() { return [].filter.call(document.querySelectorAll("#wsList li"), function (l) { return !l.hidden; }).map(function (l) { return l.dataset.id; }); }

  // 一覽：分類和搜尋
  $("wsCats").innerHTML = ["全部"].concat(CATS).map(function (c, i) { return i && !STYLES.some(function (s) { return s.cat === i - 1; }) ? "" : '<button type="button" data-c="' + (i - 1) + '" aria-pressed="' + (i === 0) + '">' + c + "</button>"; }).join("");
  $("wsList").innerHTML = STYLES.map(function (s) { return '<li data-id="' + s.id + '"><a href="#' + s.id + '"><img src="../img/webstyles/' + s.id + '.webp" alt="" width="640" height="400" loading="lazy"><b>' + s.name + "</b><span>" + s.as + "，" + s.how + "</span></a></li>"; }).join("");
  function filter() {
    var q = $("wsFind").value.trim().toLowerCase(), n = 0;
    document.querySelectorAll("#wsList li").forEach(function (l, i) { var s = STYLES[i], ok = (cat < 0 || s.cat === cat) && (!q || (s.name + s.en + s.how + s.as + s.good + CATS[s.cat]).toLowerCase().indexOf(q) > -1); l.hidden = !ok; if (ok) n++; });
    $("wsNone").hidden = n > 0;
  }
  $("wsCats").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; cat = +b.dataset.c; this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); filter(); };
  $("wsFind").addEventListener("input", filter);

  // 試用：電腦畫面固定用 1280 寬排版再縮放，高度填滿框
  function fit() {
    var w = box.clientWidth, h = box.clientHeight; if (!w) return;
    var pw = dev === "m" ? 390 : 1280, k = dev === "m" ? Math.min(1, w / 390, h / 780) : w / 1280, ph = dev === "m" ? Math.min(844, h / k) : Math.max(720, h / k);
    if (dev === "d" && ph * k > h) { k = Math.min(k, h / ph); }
    frame.style.width = pw + "px"; frame.style.height = ph + "px"; frame.style.transform = "translate(" + (w - pw * k) / 2 + "px," + Math.max(0, (h - ph * k) / 2) + "px) scale(" + k + ")";
  }
  function paint(doc) {
    if (!doc || !doc.documentElement) return;
    ["name", "title"].forEach(function (k) { doc.querySelectorAll("[data-f=" + k + "]").forEach(function (e) { if (e._o == null) e._o = e.textContent; var v = f[k].value.trim() || e._o; f[k].placeholder = e._o; if (e.textContent !== v) e.textContent = v; }); });
    doc.documentElement.style.setProperty("--key", f.key.value);
  }
  function prompt() {
    return "幫我做一個網頁，風格是「" + cur.name + "」（" + cur.en + "）。\n\n網站主題：" + (f.topic.value.trim() || "【寫你的主題，例如：手沖咖啡店】") + "\n名稱：" + (f.name.value.trim() || "【你的名稱】") + "\n大標題：" + (f.title.value.trim() || "【你的大標題】") + "\n主色：" + f.key.value +
      "\n\n風格：\n" + cur.p.map(function (t, i) { return (i + 1) + ". " + t; }).join("\n") + "\n\n手機：" + cur.m +
      "\n\n要求：\n- 做成一個可以直接打開的 HTML 檔，CSS 和 JavaScript 都寫在裡面，不用框架。\n- 內容依主題寫成繁體中文，不要用假字。圖片先用色塊佔位，並標出建議尺寸。\n- 鍵盤也能操作；使用者關閉動態效果時，停掉自動播放的動畫。\n- 在 375px 和 1280px 寬都不能破版，文字不能被圖片蓋到看不清楚。\n- 上面沒寫到的地方也要跟著這個風格走，不要退回常見的模板樣子。";
  }
  function update() { if (cur) { $("wsPrompt").textContent = prompt(); paint(frame.contentDocument); } }
  function show(id) {
    cur = STYLES.filter(function (s) { return s.id === id; })[0]; if (!cur) return close();
    f.key.value = cur.key;   // 每種風格都從自己的主色開始
    $("wsCur").textContent = cur.name; $("wsHow").textContent = cur.how + "。"; $("wsGood").textContent = cur.good; $("wsBad").textContent = cur.bad;
    if (!dlg.open) { dlg.showModal(); dlg.focus(); }
    frame.title = cur.name + "的預覽"; frame.contentWindow.location.replace(new URL("demo/" + cur.id + ".html", root).href);
    dlg.querySelector(".ws-side").scrollTop = 0; fit(); update();
  }
  function close() { cur = null; if (dlg.open) dlg.close(); frame.contentWindow.location.replace("about:blank"); }
  function leave() { if (opened) { opened = false; history.back(); } else { history.replaceState(null, "", root); close(); } }
  function step(n) { var a = shown(); if (a.indexOf(cur.id) < 0) a = STYLES.map(function (s) { return s.id; }); var id = a[(a.indexOf(cur.id) + n + a.length) % a.length]; history.replaceState(null, "", "#" + id); show(id); }
  function route() { var id = location.hash.slice(1); if (id) show(id); else { opened = false; close(); } }
  $("wsList").addEventListener("click", function (e) { if (e.target.closest("a")) opened = true; });
  $("wsLuck").onclick = function () { var a = shown(); if (!a.length) return; opened = true; location.hash = a[Math.random() * a.length | 0]; };
  $("wsPrev").onclick = function () { step(-1); }; $("wsNext").onclick = function () { step(1); }; $("wsClose").onclick = leave;
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); leave(); });
  addEventListener("hashchange", route); addEventListener("popstate", function () { if (!location.hash) route(); });

  function html() {
    return fetch(new URL("demo/" + cur.id + ".html", root).href).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, "text/html"); paint(d); if (f.name.value.trim()) d.title = f.name.value.trim();
      // 圖片換成完整網址，存到自己電腦也看得到
      return "<!doctype html>\n" + d.documentElement.outerHTML.replace(/\.\.\/\.\.\/img\//g, new URL("../img/", root).href);
    });
  }
  function done(b, t) { var o = b.dataset.o || (b.dataset.o = b.textContent); b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = o; }, 1800); }
  frame.addEventListener("load", function () { if (cur) paint(frame.contentDocument); });
  Object.keys(f).forEach(function (k) { f[k].addEventListener("input", update); });
  function press() { document.querySelectorAll("[data-dev]").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.dev === dev); }); }
  document.querySelectorAll("[data-dev]").forEach(function (b) { b.onclick = function () { dev = b.dataset.dev; press(); fit(); }; });
  $("wsFull").onclick = function () { var u = "demo/" + cur.id + ".html"; (box.requestFullscreen ? box.requestFullscreen() : Promise.reject()).catch(function () { window.open(u, "_blank"); }); };
  $("wsCopy").onclick = function () { var b = this; navigator.clipboard.writeText(prompt()).then(function () { done(b, "已複製"); }, function () { var r = document.createRange(); r.selectNodeContents($("wsPrompt")); getSelection().removeAllRanges(); getSelection().addRange(r); done(b, "已選取，請按 Ctrl+C"); }); };
  $("wsDown").onclick = function () { var b = this; html().then(function (t) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/html" })); a.download = cur.id + ".html"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); done(b, "已下載"); }).catch(function () { done(b, "下載失敗，再試一次"); }); };
  new ResizeObserver(fit).observe(box); document.addEventListener("fullscreenchange", function () { setTimeout(fit, 60); });
  press(); route();
})();
