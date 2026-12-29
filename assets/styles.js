/* 風格大全：自選多張比較、組提示詞、搜尋與篩選。資料在頁面的 #stData（由 tools/styles/build.mjs 產生） */
(function () {
  var data = JSON.parse(document.getElementById("stData").textContent), all = data.styles, img = data.img;
  function $(id) { return document.getElementById(id); }
  var DEFAULT = "一隻戴頭巾的橘貓，在夜晚的麵攤撈麵";
  var T = window.STYLE_TOOLS, MAX = 6, wall = $("wall");
  function by(slug) { return all.filter(function (s) { return s.slug === slug; })[0]; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  var cur = by(data.current) || all[0];                    /* 下面提示詞用的風格 */
  var picks = [cur.slug === "original" ? "watercolor" : "original", cur.slug], view = "drag";

  /* 比較區：兩張可以拖拉，其他張數用並排 */
  var cmp = $("cmp"), grid = $("grid"), range = $("cmpRange");
  range.addEventListener("input", function () { cmp.style.setProperty("--x", range.value + "%"); });
  function paintCmp() {
    var drag = view === "drag" && picks.length === 2;
    cmp.hidden = !drag; grid.hidden = drag;
    if (drag) [["Left", 0], ["Right", 1]].forEach(function (x) { var s = by(picks[x[1]]); $("img" + x[0]).src = img + s.slug + ".webp"; $("img" + x[0]).alt = s.name + "風格的橘貓拉麵師傅"; $("lb" + x[0]).textContent = s.name; });
    else {
      grid.textContent = ""; grid.dataset.n = picks.length;
      picks.forEach(function (slug) {
        var s = by(slug), b = el("button"), i = el("img"); b.type = "button"; b.dataset.zoom = slug; b.setAttribute("aria-label", "放大看" + s.name);
        i.src = img + slug + ".webp"; i.alt = ""; i.width = 1200; i.height = 900;
        b.appendChild(i); b.appendChild(el("span", "", s.name)); grid.appendChild(b);
      });
    }
    document.querySelectorAll("[data-view]").forEach(function (b) {
      var d = b.dataset.view === "drag"; b.setAttribute("aria-pressed", d === drag);
      if (d) { b.disabled = picks.length !== 2; b.title = b.disabled ? "選兩張才能拖拉" : ""; }
    });
  }
  document.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { view = b.dataset.view; paintCmp(); }); });
  function zoom(slug) {
    T.zoom(picks.map(function (p) { var s = by(p); return { img: img + p + ".webp", name: s.name, en: s.en, note: s.look.join("、"), prompt: function () { return prompt(s); } }; }), Math.max(0, picks.indexOf(slug)));
  }
  $("zoomBtn").addEventListener("click", function () { zoom(cur.slug); });
  grid.addEventListener("click", function (e) { var b = e.target.closest("[data-zoom]"); if (b) zoom(b.dataset.zoom); });

  /* 提示詞 */
  function prompt(st) {
    st = st || cur;
    var photo = document.querySelector("input[name=mode]:checked").value === "photo";
    var subject = $("subject").value.trim();
    var first = photo
      ? "請把我上傳的照片重畫成下面的風格。保留人物長相、動作和構圖。" + (subject ? "\n補充：" + subject : "")
      : "請畫一張圖。\n主題：" + (subject || DEFAULT);
    return first + "\n風格：" + st.prompt + "。\n要求：背景和道具也用同一種風格，從頭重畫，不要只套濾鏡。不要文字、Logo 和浮水印。";
  }
  function paint() { $("promptText").textContent = prompt(); }
  $("subject").addEventListener("input", paint);
  document.querySelectorAll("input[name=mode]").forEach(function (r) { r.addEventListener("change", paint); });
  $("copyBtn").addEventListener("click", function () { T.copy(this, prompt(), $("promptText")); });
  document.querySelectorAll("[data-copy]").forEach(function (b) { b.addEventListener("click", function () { var p = $(b.dataset.copy); T.copy(b, p.textContent, p); }); });
  paint();

  /* 單一風格頁：用選單換比較對象 */
  if ($("leftSel")) {
    var sel = $("leftSel"), swap = function () { picks[0] = sel.value; $("moreCmp").href = "../#" + picks.join(","); paintCmp(); };
    sel.addEventListener("change", swap); swap();
  }

  /* 以下只有總覽頁才有 */
  if (!wall) return;
  var links = [].slice.call(wall.querySelectorAll("a[data-slug]")), msgTimer;
  links.forEach(function (a) { a.setAttribute("role", "button"); a.appendChild(el("span", "tick")); });
  function message(warn) {
    var t = warn || (picks.length === 1 ? "再點一種風格，就能一起比" : "正在比較 " + picks.length + " 種，最多 " + MAX + " 種");
    $("trayMsg").textContent = t; $("barMsg").textContent = warn || "已選 " + picks.length + " 種";
    clearTimeout(msgTimer); if (warn) msgTimer = setTimeout(function () { message(); }, 3500);
  }
  function paintAll(push) {
    paintCmp(); message();
    $("curName").textContent = cur.name; $("curEn").textContent = cur.en;
    $("curLook").textContent = cur.look.join("、"); $("curPage").href = cur.slug + "/";
    links.forEach(function (a) { var n = picks.indexOf(a.dataset.slug); a.setAttribute("aria-pressed", n > -1); a.querySelector(".tick").textContent = n > -1 ? n + 1 : ""; });
    var tray = $("tray"); tray.textContent = "";
    picks.forEach(function (slug, n) {
      var li = el("li"), b = el("button", "nm", n + 1 + " " + by(slug).name), x = el("button", "rm", "✕");
      b.type = x.type = "button"; b.dataset.cur = slug; b.setAttribute("aria-pressed", slug === cur.slug); b.title = "看這種的提示詞";
      x.dataset.rm = slug; x.setAttribute("aria-label", "移除" + by(slug).name); li.appendChild(b); if (picks.length > 1) li.appendChild(x); tray.appendChild(li);
    });
    if (picks.length > 2) { var li = el("li"), c = el("button", "clr", "清掉重選"); c.type = "button"; c.dataset.clr = "1"; li.appendChild(c); tray.appendChild(li); }
    paint(); if (push) history.replaceState(null, "", "#" + picks.join(","));
  }
  function remove(slug) {
    if (picks.length === 1) return message("至少要留一種");
    picks.splice(picks.indexOf(slug), 1); if (cur.slug === slug) cur = by(picks[picks.length - 1]); paintAll(true);
  }
  function toggle(slug) {
    if (picks.indexOf(slug) > -1) return remove(slug);
    if (picks.length >= MAX) return message("最多 " + MAX + " 種，先拿掉一種");
    picks.push(slug); cur = by(slug); paintAll(true);
  }
  wall.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-slug]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); toggle(a.dataset.slug);
  });
  wall.addEventListener("keydown", function (e) { var a = e.target.closest("a[data-slug]"); if (a && e.key === " ") { e.preventDefault(); toggle(a.dataset.slug); } });
  $("tray").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.rm) remove(b.dataset.rm);
    else if (b.dataset.clr) { picks = [cur.slug]; paintAll(true); }
    else { cur = by(b.dataset.cur); paintAll(); }
  });
  /* 比較圖捲出畫面時，底部顯示已選幾種 */
  $("barGo").addEventListener("click", function () { wall.closest(".bench").scrollIntoView(); });
  if (window.IntersectionObserver) new IntersectionObserver(function (x) { $("cmpbar").hidden = x[0].isIntersecting || x[0].boundingClientRect.top > 0; }, { rootMargin: "-72px 0px 0px" }).observe($("shots"));

  var use = "";
  function filter() {
    var q = $("q").value.trim().toLowerCase(), n = 0;
    links.forEach(function (a) {
      var s = all.filter(function (x) { return x.slug === a.dataset.slug; })[0];
      var ok = (!use || s.good.indexOf(use) > -1) && (!q || (s.name + s.en + s.look.join("") + s.catName).toLowerCase().indexOf(q) > -1);
      a.parentNode.hidden = !ok; if (ok) n++;
    });
    document.querySelectorAll("#wall .grp").forEach(function (g) { g.hidden = !g.querySelector("li:not([hidden])"); });
    $("none").hidden = n > 0; $("libLink").href = "library/?q=" + encodeURIComponent($("q").value.trim());
  }
  $("q").addEventListener("input", filter);
  $("uses").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    use = b.dataset.use;
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    filter();
  });
  /* 網址 #clay,vhs 可以分享比較結果；只寫一種時和原圖比 */
  function fromHash() {
    var l = decodeURIComponent(location.hash.slice(1)).split(",").filter(function (s, i, a) { return by(s) && a.indexOf(s) === i; }).slice(0, MAX);
    if (l.length) { cur = by(l[l.length - 1]); picks = l.length === 1 && l[0] !== "original" ? ["original", l[0]] : l; }
    paintAll();
  }
  addEventListener("hashchange", fromHash); fromHash();
})();
