/* 所有頁面共用的程式：讀 site.js，頁面上有哪個區塊就填哪個 */
(function () {
  var D = window.AILAB || { site: {}, apps: [], works: [] };
  var S = D.site || {}, email = S.email || "ailabtw88@gmail.com";
  var apps = (D.apps || []).slice().sort(function (a, b) { return (b.week || 0) - (a.week || 0); });
  var real = apps.filter(function (a) { return !a.sample; });
  var works = D.works || [];
  var base = window.AILAB_LAYOUT.base;
  window.AILAB_LAYOUT.footer();
  function url(u) { return /^(https?:)?\/\//.test(u) ? u : base + u; }   // site.js 的站內路徑都從根目錄算起
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function count(st) { return real.filter(function (a) { return a.status === st; }).length; }
  function num(v, money) { if (v == null || v === "") return "—"; var n = Number(v).toLocaleString("zh-TW"); return money ? '<small style="font-size:18px;margin-right:4px">NT$</small>' + n : n; }
  function ext(u) { return ' href="' + esc(u) + '" target="_blank" rel="noopener"'; }

  /* theme switch: cream (default) / dark, remembered per visitor */
  var tb = $("themeBtn"), root = document.documentElement;
  function paintTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    tb.setAttribute("aria-pressed", dark); tb.setAttribute("aria-label", dark ? "切換成米色版面" : "切換成深色版面");
    tb.querySelector(".lbl").textContent = dark ? "米色版" : "深色版";
  }
  tb.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") !== "dark";
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("ailab-theme", dark ? "dark" : "light"); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* header menu (mobile) */
  var hdr = $("hdr"), mb = $("menuBtn");
  mb.addEventListener("click", function () { var o = hdr.classList.toggle("open"); mb.setAttribute("aria-expanded", o); mb.setAttribute("aria-label", o ? "關閉選單" : "開啟選單"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && hdr.classList.contains("open")) { hdr.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); mb.focus(); } });

  /* works */
  function workName(w) { return esc(w.name) + (w.nameEn ? ' <span class="en">' + esc(w.nameEn) + '</span>' : ""); }
  function askUrl(w) { return esc(base + "contact/?ref=" + encodeURIComponent(w.name)); }
  function workUrl(w) { return esc(base + "works/#work-" + w.slug); }
  /* 滿版作品：作品頁一件一個畫面，首頁精選（home）三件排成一條。配色和字體在 site.css 的 .w-<slug>，沒設定的用黑底白字 */
  function workFull(w, home) {
    var tag = home ? "h3" : "h2", waitUrl = esc(base + "lab/?want=" + encodeURIComponent(w.slug) + "#joinForm");
    var name = esc(w.short || w.name) + (w.nameEn ? ' <span class="en">' + esc(w.nameEn) + "</span>" : "");
    function more(href, text) { return '<a class="tlink plain" href="' + href + '">' + text + " →</a>"; }
    return '<section class="full w-' + esc(w.slug) + '"' + (home ? "" : ' id="work-' + esc(w.slug) + '"') + '><img class="shot" src="' + esc(url(w.cover || w.image)) + '" alt="' + esc(w.name) + ' 畫面">' +
      '<div class="wrap"><' + tag + ' class="t">' + (home ? '<a href="' + workUrl(w) + '">' + name + "</a>" : name) + "</" + tag + ">" +
      '<div class="row"><p>' + esc(home && w.line || w.brief || w.tagline) + '</p><div class="acts">' +
      (w.url ? '<a class="btn go"' + ext(url(w.url)) + ' data-track="open_app" data-slug="' + esc(w.slug) + '">' + esc(w.cta || "開啟 App") + ' <span class="arrow">↗</span></a>' : "") +
      (w.page ? more(esc(url(w.page)), "看介紹") : "") + (w.waitlist ? more(waitUrl, "加入候補") : "") +
      (home ? "" : more(askUrl(w), w.waitlist ? "詢問客製化版本" : "我也想做這類工具")) + "</div></div></div></section>";
  }
  if ($("featCards")) {
    var feat = works.filter(function (w) { return w.featured && w.image; });
    if (!feat.length) feat = works.slice(0, 3);
    var reel = $("featCards");
    reel.innerHTML = feat.map(function (w) { return workFull(w, true); }).join("");
    $("allWorks").textContent = "看全部 " + works.length + " 件作品 →";
    var panels = [].slice.call(reel.children);
    var openPanel = function (p) { panels.forEach(function (x) { x.classList.toggle("on", x === p); }); };
    openPanel(panels[0]);
    panels.forEach(function (p) {
      p.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") openPanel(p); });
      p.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) openPanel(p); });
      /* 觸控：第一下展開，展開後才開連結。手機是左右滑，不用展開 */
      p.addEventListener("click", function (e) { if (!p.classList.contains("on") && innerWidth > 900) { e.preventDefault(); openPanel(p); } });
    });
  }
  if ($("workCards")) {
    /* 能打開或開放候補的放大；還沒公開的收成小卡 */
    var soon = works.filter(function (w) { return !w.url && !w.waitlist; });
    var shown = works.filter(function (w) { return w.url || w.waitlist; });
    $("workCards").innerHTML = shown.map(function (w) { return workFull(w); }).join("");
    $("workNav").innerHTML = shown.map(function (w) { return '<a href="#work-' + esc(w.slug) + '">' + esc(w.short || w.name) + "</a>"; }).join("") + (soon.length ? '<a href="#soonWorks">準備公開</a>' : "");
    /* 捲到哪一件，上方就標哪一件 */
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var a = $("workNav").querySelector('a[href="#' + e.target.id + '"]');
          if (e.isIntersecting) { a.setAttribute("aria-current", "true"); $("workNav").scrollLeft = a.offsetLeft - 60; } else a.removeAttribute("aria-current");
        });
      }, { rootMargin: "-50% 0px -50% 0px" });
      document.querySelectorAll(".full,#soonWorks").forEach(function (el) { seen.observe(el); });
    }
    $("soonCards").innerHTML = soon.map(function (w) {
      return '<article class="soon-card" id="work-' + esc(w.slug) + '"><h3>' + workName(w) + '</h3><p>' + esc(w.tagline) + '</p><a class="tlink plain" href="' + askUrl(w) + '">詢問這類工具 →</a></article>';
    }).join("");
    $("soonWorks").hidden = !soon.length;
    /* 卡片是後來才填的，帶 #work-… 進來時補捲一次 */
    var target = location.hash.indexOf("#work-") === 0 && $(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
  /* hero: real-screenshot tag link */
  var sv = works.filter(function (w) { return w.slug === "starvoyager"; })[0], t = $("heroTag");
  if (t && sv && sv.url) { t.href = sv.url; t.target = "_blank"; t.rel = "noopener"; t.innerHTML = "<span class=\"k\">實際畫面｜</span><b>" + esc(sv.name) + " " + esc(sv.nameEn) + "</b>・開啟 App <span class=\"arrow\">↗</span>"; }
  /* services: link each to its own case */
  document.querySelectorAll("[data-case]").forEach(function (el) {
    var k = el.getAttribute("data-case"), list = works.filter(function (w) { return w.kind === k; });
    if (!list.length) { el.remove(); return; }
    el.innerHTML = "案例：" + list.map(function (w) { return '<a href="' + workUrl(w) + '">' + esc(w.name) + '</a>'; }).join("、");
  });

  /* contact: prefill the reference work passed from a work card */
  var ref = new URLSearchParams(location.search).get("ref");
  if ($("refInput") && ref) { $("refInput").value = ref; $("moreInfo").open = true; }
  /* links to a folded block (#privacy) open it */
  function unfold() { var d = location.hash.length > 1 && $(location.hash.slice(1)); if (d && d.tagName === "DETAILS") d.open = true; }
  addEventListener("hashchange", unfold); unfold();
  document.querySelectorAll('a[href="#privacy"]').forEach(function (a) { a.addEventListener("click", function () { $("privacy").open = true; }); });

  /* metrics: only shown once there is something real to show */
  if ($("numbers")) {
  var M = S.metrics || {};
  $("mMrr").innerHTML = num(M.mrr, true); $("mPaid").innerHTML = num(M.paidUsers); $("mSubs").innerHTML = num(M.subscribers); $("mShipped").textContent = count("shipped");
  $("mNote").textContent = M.updated ? "最後更新：" + M.updated : "";
  if (M.mrr != null || M.paidUsers != null || M.subscribers != null) $("numbers").hidden = false;
  }

  document.querySelectorAll(".mail-link, .mail-text").forEach(function (a) { a.href = "mailto:" + email; if (a.className === "mail-text") a.textContent = email; });

  var soc = S.social || {};
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var k = a.getAttribute("data-social"), u = soc[k];
    if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; }
    else if (k === "youtube") { a.remove(); }
    else { a.removeAttribute("href"); a.className = "soon"; a.title = "即將開站"; }
  });

  /* IG 帳號名稱直接從連結取，換帳號只要改 site.js */
  document.querySelectorAll("[data-handle]").forEach(function (el) {
    var m = (soc[el.getAttribute("data-handle")] || "").match(/\/@?([\w.]+)\/?$/);
    if (m) el.textContent = "@" + m[1]; else el.remove();
  });

  /* guides */
  var guides = D.guides || [];
  if ($("guideCards")) {
    $("guideCards").innerHTML = guides.map(function (g) {
      return '<a class="guide-card" href="' + esc(url(g.url)) + '"><span class="pic">' + (g.images || []).map(function (i) { return '<img src="' + esc(url(i)) + '" alt="" width="480" height="480" loading="lazy">'; }).join("") +
        '</span><span class="txt"><h3>' + esc(g.name) + '</h3><p>' + esc(g.tagline) + '</p><span class="tlink">' + esc(g.cta || "看教學") + ' <span class="arrow">↗</span></span></span></a>';
    }).join("");
  }

  /* weekly lab cards (existing data) */
  var stLabel = { shipped: "已上線", building: "製作中", idea: "構想" };
  var offLabel = { free: "免費", subscribe: "訂閱", template: "模板" };
  if ($("appCards")) {
  $("appCards").innerHTML = apps.map(function (a) {
    var cta = a.demoUrl
      ? '<a class="btn primary sm"' + ext(a.demoUrl) + '>免費試用</a>'
      : '<a class="btn sm" href="#joinForm" data-want="' + esc(a.id) + '">加入候補</a>';
    var vid = a.videoUrl ? '<a class="btn sm"' + ext(a.videoUrl) + '>看 Demo</a>' : "";
    var chips = (a.tags || []).concat((a.offer || []).map(function (o) { return offLabel[o] || o; }));
    return '<article class="card">' + (a.image ? '<img class="pic" src="' + esc(url(a.image)) + '" alt="" width="1200" height="800" loading="lazy">' : "") + '<div class="card-top"><span class="eyebrow">Week ' + esc(String(a.week).padStart(2, "0")) + '</span><span>' +
      (a.sample ? '<span class="badge sample">範例</span> ' : "") + '<span class="badge ' + esc(a.status) + '">' + esc(stLabel[a.status] || a.status) + '</span></span></div>' +
      '<h3>' + esc(a.name) + '</h3><div class="en">' + esc(a.nameEn) + '</div><p class="tag">' + esc(a.tagline) + '</p>' +
      (a.problem ? '<p class="pain">' + esc(a.problem) + '</p>' : "") +
      '<div class="chips">' + chips.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join("") + '</div>' +
      '<div class="card-foot">' + cta + vid + '<span class="price">' + esc(a.price || "上線時公布") + '</span></div></article>';
  }).join("");

  var waitApps = works.filter(function (w) { return w.waitlist; }).map(function (w) { return { id: w.slug, name: w.name }; })
    .concat(apps.filter(function (a) { return !a.demoUrl; }));
  $("interests").innerHTML = waitApps.map(function (a) {
    return '<label><input type="checkbox" name="want" value="' + esc(a.name) + '" data-id="' + esc(a.id) + '">' + esc(a.name) + '</label>';
  }).join("");
  /* 從作品卡「加入候補」過來時，先幫訪客勾好 */
  var pre = new URLSearchParams(location.search).get("want");
  document.querySelectorAll("#interests input").forEach(function (c) { if (pre && c.getAttribute("data-id") === pre) c.checked = true; });
  document.querySelectorAll("[data-want]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cb = document.querySelector('#interests input[data-id="' + b.getAttribute("data-want") + '"]');
      if (cb) cb.checked = true;
      setTimeout(function () { var i = document.querySelector("#joinForm input[type=email]"); if (i) i.focus({ preventScroll: true }); }, 400);
    });
  });

  }

  /* forms: saved by functions/api/submit.js, or a prepared email if that fails */
  document.querySelectorAll("#inqForm, form[data-join], #wishForm").forEach(function (f) { // 隱藏欄位，只有機器人會填
    f.insertAdjacentHTML("beforeend", '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">');
  });
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function submit(form, kind, subject, fields, okMsg) {
    var box = form.querySelector(".result"), btn = form.querySelector("button[type=submit]"), btnHtml = btn.innerHTML;
    var lines = [subject]; Object.keys(fields).forEach(function (k) { if (fields[k]) lines.push(k + "：" + fields[k]); });
    var text = lines.join("\n");
    if (S.formEndpoint) {
      btn.disabled = true; btn.textContent = "送出中…";
      var payload = { kind: kind, fields: fields, website: form.elements["website"].value };
      fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw 0; box.innerHTML = '<div class="ok good">' + okMsg + '</div>'; form.reset(); })
        .catch(function () { fallback(box, text, "暫時無法送出，你填的內容都還在。可以再按一次送出，或用下面的按鈕把訊息寄到 " + esc(email) + "。"); })
        .then(function () { btn.disabled = false; btn.innerHTML = btnHtml; });
    } else {
      fallback(box, text, "請按「開啟郵件程式」把這段訊息寄到 <b>" + esc(email) + "</b>，我會親自回覆。");
    }
  }
  function fallback(box, text, intro) {
    var mailto = "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent("[AILabTW] " + text.split("\n")[0]) + "&body=" + encodeURIComponent(text);
    box.innerHTML = '<div class="ok"><p style="margin:0">' + intro + "</p><pre>" + esc(text) + '</pre><div class="actions"><a class="btn primary sm" href="' + mailto + '">開啟郵件程式</a><button type="button" class="btn sm copy">複製訊息</button></div></div>';
    box.querySelector(".copy").addEventListener("click", function () {
      var b = this;
      try { navigator.clipboard.writeText(text).then(function () { b.textContent = "已複製"; }, function () { b.textContent = "請手動複製"; }); }
      catch (e) { b.textContent = "請手動複製"; }
    });
  }
  function say(form, msg, focusEl) { form.querySelector(".result").innerHTML = '<div class="ok">' + msg + '</div>'; if (focusEl) focusEl.focus(); }
  function needEmail(form, optional) {
    var i = form.querySelector("input[type=email]"), v = i.value.trim();
    if ((!optional || v) && !validEmail(v)) { say(form, "請填一個有效的 Email。", i); return null; }
    return v;
  }
  if ($("inqForm")) $("inqForm").addEventListener("submit", function (e) {
    e.preventDefault(); var f = this;
    var name = f.elements["name"].value.trim(), problem = f.elements["problem"].value.trim();
    if (!name) { say(f, "請告訴我怎麼稱呼你。", f.elements["name"]); return; }
    var v = needEmail(f); if (v == null) return;
    if (!problem) { say(f, "請簡單寫下你想解決的問題，一兩句就可以。", f.elements["problem"]); return; }
    submit(f, "inquiry", "專案洽詢：" + name, { 稱呼: name, Email: v, 想解決的問題: problem, 參考作品或連結: f.elements["ref"].value.trim(), 預算範圍: f.elements["budget"].value, 希望完成時間: f.elements["timeline"].value },
      "已收到你的需求，後續會透過你留下的 Email 聯繫。");
  });
  document.querySelectorAll("form[data-join]").forEach(function (f) { f.addEventListener("submit", function (e) {
    e.preventDefault(); var v = needEmail(this); if (v == null) return;
    var want = Array.prototype.map.call(this.querySelectorAll("input[name=want]:checked"), function (c) { return c.value; }).join("、");
    submit(this, want ? "waitlist" : "newsletter", want ? "加入候補名單" : "訂閱造物週報", { Email: v, 想試用: want }, "加入成功！工具上線時第一個通知你。");
  }); });
  if ($("wishForm")) $("wishForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var pain = this.pain.value.trim();
    if (!pain) { say(this, "請寫下你遇到的麻煩。", this.pain); return; }
    var v = needEmail(this, true); if (v == null) return;
    submit(this, "wish", "許願池", { 行業: this.industry.value, 痛點: pain, Email: v }, "收到你的許願了！這週五會整理成投票。");
  });
})();
