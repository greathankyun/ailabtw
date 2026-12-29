/* 風格大全共用：放大看圖、複製，以及風格圖庫和提示詞產生器兩頁。資料在 styles/data.json（由 tools/styles/build.mjs 產生） */
(function () {
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function copy(btn, text, node) {
    var old = btn._label || (btn._label = btn.textContent);
    function show(t) { btn.textContent = t; clearTimeout(btn._t); btn._t = setTimeout(function () { btn.textContent = old; }, 2200); }
    function manual() { if (node) { var r = document.createRange(), s = getSelection(); r.selectNodeContents(node); s.removeAllRanges(); s.addRange(r); } show("已選取，請手動複製"); }
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(text).then(function () { show("已複製"); }, manual);
  }

  /* 放大看完整圖。items：{img, name, en, note, prompt(), link} */
  var dlg, items, at;
  function paintZoom() {
    var i = items[at];
    dlg.img.src = i.img; dlg.img.alt = i.name;
    dlg.name.textContent = i.name; dlg.en.textContent = i.en; dlg.note.textContent = i.note || ""; dlg.note.hidden = !i.note;
    dlg.text.textContent = i.prompt();
    dlg.link.hidden = !i.link; if (i.link) dlg.link.href = i.link;
    dlg.nav.hidden = items.length < 2; dlg.num.textContent = (at + 1).toLocaleString() + " / " + items.length.toLocaleString();
  }
  function step(d) { at = (at + d + items.length) % items.length; paintZoom(); }
  function zoom(list, index) {
    if (!dlg) {
      dlg = el("dialog", "zoom"); dlg.setAttribute("aria-label", "完整圖");
      dlg.innerHTML = '<div class="pic"><img alt=""></div><div class="info"><button type="button" class="x" aria-label="關閉">✕</button><h2></h2><p class="en"></p><p class="note"></p><pre tabindex="0" aria-label="提示詞"></pre>' +
        '<div class="go"><button type="button" class="btn ink cp">複製提示詞</button><a class="btn mk">到產生器調整</a></div><div class="nv"><button type="button" class="btn sm" data-d="-1">← 上一張</button><span></span><button type="button" class="btn sm" data-d="1">下一張 →</button></div></div>';
      document.body.appendChild(dlg);
      var q = function (s) { return dlg.querySelector(s); };
      dlg.img = q("img"); dlg.name = q("h2"); dlg.en = q(".en"); dlg.note = q(".note"); dlg.text = q("pre"); dlg.link = q(".mk"); dlg.nav = q(".nv"); dlg.num = q(".nv span");
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".x")) dlg.close(); var b = e.target.closest("[data-d]"); if (b) step(+b.dataset.d); });
      dlg.addEventListener("keydown", function (e) { if (items.length > 1 && e.key === "ArrowLeft") step(-1); if (items.length > 1 && e.key === "ArrowRight") step(1); });
      q(".cp").addEventListener("click", function () { copy(this, dlg.text.textContent, dlg.text); });
    }
    items = list; at = index; paintZoom(); dlg.showModal();
  }
  window.STYLE_TOOLS = { copy: copy, zoom: zoom };

  var isLib = !!$("shelf"), isMaker = !!$("mkForm");
  if (!isLib && !isMaker) return;
  var up = "../../img/styles/", params = new URLSearchParams(location.search);
  fetch("../data.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    d.own.forEach(function (s) { s.own = true; });
    (isLib ? library : maker)(d);
  }).catch(function () { var n = $("none"); n.hidden = false; n.textContent = "風格資料沒有載入成功，請重新整理。"; });

  function thumb(s) { return up + (s.own ? "thumb/" : "lib/") + s.s + ".webp"; }
  function big(s) { return up + (s.own ? "" : "lib/") + s.s + ".webp"; }
  /* 名稱開頭符合的排前面，再來是名稱含有、特徵含有 */
  function search(list, q) {
    q = q.trim().toLowerCase(); if (!q) return list;
    return list.map(function (s) {
      var z = s.z.toLowerCase(), e = s.e.toLowerCase(), k = z.indexOf(q) === 0 || e.indexOf(q) === 0 ? 0 : z.indexOf(q) > 0 || e.indexOf(q) > 0 ? 1 : (s.p + (s.t || "")).toLowerCase().indexOf(q) > -1 ? 2 : 3;
      return [k, s];
    }).filter(function (x) { return x[0] < 3; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
  }
  function tile(s) {
    var li = el("li"), b = el("button"), i = el("img"); b.type = "button"; b.dataset.s = s.s;
    i.src = thumb(s); i.alt = ""; i.loading = "lazy"; i.width = 480; i.height = 270;
    b.appendChild(i); b.appendChild(el("b", "", s.z)); b.appendChild(el("span", "", s.e)); li.appendChild(b); return li;
  }

  /* ---- 風格圖庫 ---- */
  function library(d) {
    var cat = params.get("c") || "", shown = 0, list = [], STEP = 60;
    $("q").value = params.get("q") || "";
    /* 「全部」把各類別輪流排，一打開就看得到不同的風格 */
    var groups = ["craft", "world", "mood", "print", "digital", "paint", "photo", "comic", "film", "space", "chart", "light", "wear", "camera"].map(function (c) { return d.lib.filter(function (s) { return s.c === c; }); });
    var mixed = []; for (var i = 0; mixed.length < d.lib.length; i++) groups.forEach(function (g) { if (g.length) { var n = Math.floor(i * 37 % g.length); if (i < g.length) mixed.push(gcd(37, g.length) === 1 ? g[n] : g[i]); } });
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    [["", "全部"]].concat(d.cats).forEach(function (c) { var b = el("button", "", c[1]); b.type = "button"; b.dataset.c = c[0]; $("cats").appendChild(b); });
    function item(s) {
      return { img: big(s), name: s.z, en: s.e, link: "../maker/?s=" + encodeURIComponent(s.s),
        prompt: function () { return "請畫一張圖。\n主題：〔換成你想畫的東西〕\n風格：" + s.z + "（" + s.e + "）\n風格特徵：" + s.p + "\n要求：背景和道具也用同一種風格。不要 Logo 和浮水印。"; } };
    }
    function more() {
      var f = document.createDocumentFragment();
      list.slice(shown, shown + STEP).forEach(function (s) { f.appendChild(tile(s)); });
      $("shelf").appendChild(f); shown = Math.min(shown + STEP, list.length); $("moreBtn").hidden = shown >= list.length;
    }
    function run() {
      list = search(cat ? d.lib.filter(function (s) { return s.c === cat; }) : mixed, $("q").value);
      $("shelf").textContent = ""; shown = 0; more();
      $("none").hidden = list.length > 0; $("count").textContent = list.length ? list.length.toLocaleString() + " 種" : "";
      [].forEach.call($("cats").children, function (b) { b.setAttribute("aria-pressed", b.dataset.c === cat); });
      var p = new URLSearchParams(); if (cat) p.set("c", cat); if ($("q").value.trim()) p.set("q", $("q").value.trim());
      history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
    }
    $("q").addEventListener("input", run);
    $("cats").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { cat = b.dataset.c; run(); } });
    $("moreBtn").addEventListener("click", more);
    if (window.IntersectionObserver) new IntersectionObserver(function (x) { if (x[0].isIntersecting && shown < list.length) more(); }, { rootMargin: "600px" }).observe($("moreBtn").parentNode);
    $("shelf").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      zoom(list.map(item), list.findIndex(function (s) { return s.s === b.dataset.s; }));
    });
    run();
  }

  /* ---- 提示詞產生器 ---- */
  /* 每個選項：[選單上的字, 中文提示詞, 英文提示詞, 建議比例] */
  var O = {
    use: [["社群貼文", "社群貼文，縮圖時主體也要清楚", "social media post, subject still readable as a small thumbnail", "4:5"], ["限時動態或 Reels 封面", "直式短影音封面，重點放在中間，上下留空", "vertical short-video cover, key content in the centre, empty space at top and bottom", "9:16"], ["商品圖", "商品圖，商品是主角，形狀和材質清楚", "product image, the product is the hero, clear shape and material", "1:1"], ["海報", "海報，主題一眼看得懂", "poster, the subject reads at a glance", "3:4"], ["簡報配圖", "簡報配圖，畫面單純，一側留空放文字", "slide illustration, simple scene, one side left empty for text", "16:9"], ["網站橫幅", "網站橫幅，主體偏一側，另一側留空", "website banner, subject on one side, empty space on the other", "16:9"], ["頭像", "頭像，臉部置中，裁成圓形也完整", "profile picture, face centred, still complete when cropped to a circle", "1:1"], ["貼圖", "貼圖，單一角色，輪廓清楚，外圍留白邊", "sticker, single character, clear outline, white border around it", "1:1"], ["桌布", "桌布，細節不要太滿，留出放圖示的空間", "wallpaper, uncluttered, room for icons", "16:9"]],
    ratio: [["方形 1:1", "1:1", "1:1"], ["直式 4:5", "4:5", "4:5"], ["直式 3:4", "3:4", "3:4"], ["手機直式 9:16", "9:16", "9:16"], ["橫式 4:3", "4:3", "4:3"], ["寬螢幕 16:9", "16:9", "16:9"]],
    comp: [["主體置中", "主體置中，四周留白", "subject centred with space around it"], ["近拍特寫", "近拍特寫，看得到表面細節", "close-up showing surface detail"], ["半身", "半身構圖", "waist-up framing"], ["全身", "全身入鏡，頭腳不要切到", "full body in frame, nothing cropped"], ["遠景", "遠景，主體小，環境大", "wide shot, small subject in a large environment"], ["正上方俯拍", "從正上方往下看", "top-down view"], ["低角度仰拍", "低角度往上看，主體顯得高大", "low angle looking up, the subject feels tall"], ["大量留白", "主體放在一側，其餘大量留白", "subject on one side, generous negative space"]],
    light: [["早晨側光", "早晨柔和的側光", "soft morning side light"], ["黃昏暖光", "黃昏的暖色逆光", "warm golden-hour backlight"], ["陰天柔光", "陰天均勻的柔光，影子很淡", "even overcast light, faint shadows"], ["攝影棚柔光", "攝影棚柔光箱，邊緣乾淨", "studio softbox light, clean edges"], ["硬光長影", "強烈硬光，影子清楚又長", "hard light with long crisp shadows"], ["夜晚燈光", "夜晚，燈籠或路燈的暖光照亮主體", "night scene lit by warm lamps"], ["霓虹", "霓虹燈的紅藍雙色光", "red and blue neon light"], ["燭光", "昏暗中的燭光", "candlelight in a dark room"]],
    color: [["明亮活潑", "明亮、飽和、對比清楚", "bright, saturated, clear contrast"], ["柔和粉彩", "柔和的粉彩色", "soft pastels"], ["溫暖大地色", "米白、棕、磚紅等大地色", "warm earth tones: cream, brown, brick red"], ["冷色", "藍、青、灰的冷色調", "cool palette of blue, teal and grey"], ["黑白", "只用黑、白、灰", "black, white and grey only"], ["限兩色", "只用兩種顏色加紙白", "two ink colours plus paper white"], ["低飽和", "低飽和、偏灰的顏色", "muted, desaturated colours"]],
    bg: [["純色", "乾淨的單一純色背景", "plain single-colour background"], ["去背用白底", "純白背景，主體邊緣完整，方便去背", "pure white background, complete clean edges for cut-out"], ["簡單場景", "簡單的場景，道具不超過三樣", "simple setting with at most three props"], ["豐富場景", "細節豐富的場景，主體仍然最醒目", "richly detailed setting, subject still stands out"], ["模糊背景", "背景模糊，只有主體清楚", "blurred background, only the subject in focus"]]
  };
  function maker(d) {
    var all = d.own.concat(d.lib), cur, lang = "zh", ratioTouched = false;
    var NONE = { use: "不指定", ratio: "不指定", comp: "不指定", light: "照風格原本的", color: "照風格原本的", bg: "不指定" };
    Object.keys(O).forEach(function (k) { [[NONE[k]]].concat(O[k]).forEach(function (o, i) { var x = el("option", "", o[0]); x.value = i; $(k).appendChild(x); }); });
    function mode() { return document.querySelector("input[name=mode]:checked").value; }
    function opt(k) { return O[k][$(k).value - 1]; }
    function build(zh) {
      var photo = mode() === "photo", s = $("subject").value.trim(), n = zh ? 1 : 2, L = [];
      function add(k, a, b) { var o = opt(k); if (o) L.push((zh ? a + "：" : b + ": ") + o[n]); }
      if (photo) { L.push(zh ? "請把我上傳的照片重畫成下面的風格。保留人物長相、表情、動作和構圖。" : "Redraw my uploaded photo in the style below. Keep each person's likeness, expression, pose and the composition."); if (s) L.push((zh ? "想改的地方：" : "Changes: ") + s); }
      else { L.push(zh ? "請畫一張圖。" : "Create an image."); L.push((zh ? "主題：" : "Subject: ") + (s || (zh ? "〔寫下想畫的東西〕" : "[describe your subject]"))); }
      L.push(zh ? "風格：" + cur.z + "（" + cur.e + "）\n風格特徵：" + (cur.t || cur.p) : "Style: " + cur.e + "\nStyle details: " + cur.p);
      add("use", "用途", "Use"); if (!photo) add("comp", "構圖", "Composition"); add("light", "光線", "Lighting"); add("color", "配色", "Colour"); add("bg", "背景", "Background"); add("ratio", "比例", "Aspect ratio");
      var w = $("words").value.trim(), a = $("avoid").value.trim();
      L.push(zh ? (w ? "圖上的字：只寫「" + w + "」，逐字照寫，清楚好讀，不要出現其他文字。" : "圖上不要有文字。") : (w ? "Text in the image: only \"" + w + "\", spelled exactly, clear and legible, no other text." : "No text in the image."));
      if ($("set").checked) L.push(zh ? "張數：做一組 4 張，每張內容不同，角色、配色和畫法保持一致，分開輸出。" : "Set: make 4 separate images with different content; keep the character, palette and rendering consistent.");
      L.push((zh ? "避免：" : "Avoid: ") + (a ? a + (zh ? "、" : ", ") : "") + (zh ? "Logo、浮水印、只套濾鏡的效果。" : "logos, watermarks, a simple filter effect."));
      return L.join("\n");
    }
    function paint() {
      $("comp").disabled = mode() === "photo";
      $("subjLabel").textContent = mode() === "photo" ? "想改哪裡（可以不填）" : "想畫什麼";
      $("mkText").textContent = build(lang === "zh");
      $("mkNote").textContent = lang === "en" ? "主題和圖上的字會照你打的語言放進去。" : cur.t ? "" : "這種風格的特徵是英文，ChatGPT 和 Gemini 都看得懂。";
    }
    function pick(s) {
      cur = s; $("mkImg").src = big(s); $("mkImg").alt = s.z; $("mkName").textContent = s.z; $("mkEn").textContent = s.e;
      [].forEach.call($("picks").querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.dataset.s === s.s && !!b._own === !!s.own); });
      paint();
    }
    function show(first) {
      var q = $("q").value, l = search(all, q).slice(0, 24);
      if (first && l.indexOf(first) < 0) l = [first].concat(l.slice(0, 23));
      $("picks").textContent = ""; $("none").hidden = l.length > 0;
      l.forEach(function (s) { var t = tile(s), b = t.firstChild; b._own = s.own; b.addEventListener("click", function () { pick(s); }); $("picks").appendChild(t); });
      if (cur) pick(first || cur);
    }
    var want = params.get("s");
    cur = d.lib.filter(function (s) { return s.s === want; })[0] || d.own.filter(function (s) { return s.s === (want || "watercolor"); })[0] || d.own[0];
    if (params.get("q")) $("subject").value = params.get("q");
    show(cur);
    $("q").addEventListener("input", function () { show(); });
    $("dice").addEventListener("click", function () { $("q").value = ""; show(all[Math.floor(Math.random() * all.length)]); });
    $("ratio").addEventListener("change", function () { ratioTouched = $("ratio").value !== "0"; });
    $("use").addEventListener("change", function () {   /* 選用途時帶入常用比例；自己選過比例就不動 */
      if (ratioTouched) return; var o = opt("use");
      $("ratio").value = o ? O.ratio.findIndex(function (r) { return r[1] === o[3]; }) + 1 : 0;
    });
    ["input", "change"].forEach(function (t) { $("mkForm").addEventListener(t, function (e) { if (e.target.id !== "q") paint(); }); });
    $("lang").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; lang = b.dataset.lang;
      [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b); }); paint();
    });
    $("mkCopy").addEventListener("click", function () { copy(this, $("mkText").textContent, $("mkText")); });
    $("mkReset").addEventListener("click", function () { $("mkForm").reset(); ratioTouched = false; show(cur); });
    $("mkZoom").addEventListener("click", function () { zoom([{ img: big(cur), name: cur.z, en: cur.e, prompt: function () { return $("mkText").textContent; } }], 0); });
  }
})();
