/* 風格大全：左右比較、組提示詞、搜尋與篩選。資料在頁面的 #stData（由 tools/styles/build.mjs 產生） */
(function () {
  var data = JSON.parse(document.getElementById("stData").textContent), all = data.styles, img = data.img;
  function $(id) { return document.getElementById(id); }
  var DEFAULT = "一隻戴頭巾的橘貓，在夜晚的麵攤撈麵";
  var cur = all.filter(function (s) { return s.slug === data.current; })[0] || all[0];
  var left = { slug: "original", name: "原圖" };

  /* 比較滑桿 */
  var cmp = $("cmp"), range = $("cmpRange");
  range.addEventListener("input", function () { cmp.style.setProperty("--x", range.value + "%"); });

  /* 提示詞 */
  function prompt() {
    var photo = document.querySelector("input[name=mode]:checked").value === "photo";
    var subject = $("subject").value.trim();
    var first = photo
      ? "請把我上傳的照片重畫成下面的風格。保留人物長相、動作和構圖。" + (subject ? "\n補充：" + subject : "")
      : "請畫一張圖。\n主題：" + (subject || DEFAULT);
    return first + "\n風格：" + cur.prompt + "。\n要求：背景和道具也用同一種風格，從頭重畫，不要只套濾鏡。不要文字、Logo 和浮水印。";
  }
  function paint() { $("promptText").textContent = prompt(); }
  $("subject").addEventListener("input", paint);
  document.querySelectorAll("input[name=mode]").forEach(function (r) { r.addEventListener("change", paint); });
  $("copyBtn").addEventListener("click", function () {
    var b = this;
    function show(t) { b.textContent = t; clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = "複製提示詞"; }, 2200); }
    function manual() { var r = document.createRange(), s = getSelection(); r.selectNodeContents($("promptText")); s.removeAllRanges(); s.addRange(r); show("已選取，請手動複製"); }
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(prompt()).then(function () { show("已複製"); }, manual);
  });
  paint();

  /* 以下只有總覽頁才有 */
  if (!$("wall")) return;
  var links = [].slice.call(document.querySelectorAll("#wall a[data-slug]"));
  function select(slug, push) {
    cur = all.filter(function (s) { return s.slug === slug; })[0]; if (!cur) return;
    $("imgRight").src = img + cur.slug + ".webp"; $("imgRight").alt = cur.name + "風格的橘貓拉麵師傅";
    $("lbRight").textContent = cur.name;
    $("curName").textContent = cur.name; $("curEn").textContent = cur.en;
    $("curLook").textContent = cur.look.join("、"); $("curPage").href = cur.slug + "/";
    links.forEach(function (a) { if (a.dataset.slug === slug) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    paint();
    if (push) history.replaceState(null, "", "#" + slug);
  }
  $("wall").addEventListener("click", function (e) {
    var a = e.target.closest("a[data-slug]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); select(a.dataset.slug, true);
    if (innerWidth <= 960) $("desk").scrollIntoView();
  });
  $("pin").addEventListener("click", function () {
    var pinned = left.slug !== "original";
    left = pinned ? { slug: "original", name: "原圖" } : { slug: cur.slug, name: cur.name };
    $("imgLeft").src = img + left.slug + ".webp"; $("lbLeft").textContent = left.name;
    this.textContent = pinned ? "固定在左邊，和別種比" : "左邊換回原圖";
  });

  var use = "";
  function filter() {
    var q = $("q").value.trim().toLowerCase(), n = 0;
    links.forEach(function (a) {
      var s = all.filter(function (x) { return x.slug === a.dataset.slug; })[0];
      var ok = (!use || s.good.indexOf(use) > -1) && (!q || (s.name + s.en + s.look.join("") + s.catName).toLowerCase().indexOf(q) > -1);
      a.parentNode.hidden = !ok; if (ok) n++;
    });
    document.querySelectorAll("#wall .grp").forEach(function (g) { g.hidden = !g.querySelector("li:not([hidden])"); });
    $("none").hidden = n > 0;
  }
  $("q").addEventListener("input", filter);
  $("uses").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    use = b.dataset.use;
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    filter();
  });
  function fromHash() { var h = location.hash.slice(1); if (all.some(function (s) { return s.slug === h; })) select(h); }
  addEventListener("hashchange", fromHash); select(cur.slug); fromHash();
})();
