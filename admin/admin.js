/* 名單後台。所有訪客填的內容都用 textContent 放上畫面，不當成 HTML。 */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var KIND = { newsletter: "週報", waitlist: "候補", wish: "許願", inquiry: "洽詢" };
  var all = [], tab = "all";

  function api(path, data) {
    var opt = { credentials: "same-origin", cache: "no-store" };
    if (data) { opt.method = "POST"; opt.headers = { "Content-Type": "application/json" }; opt.body = JSON.stringify(data); }
    return fetch("/api/admin/" + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, ok: r.ok, data: j }; });
    });
  }
  function show(id) { ["loading", "setup", "login", "app"].forEach(function (x) { $(x).hidden = x !== id; }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function when(s) { return new Date(s * 1000).toLocaleString("zh-TW", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }); }
  function msg(t) { $("appMsg").textContent = t || ""; }

  function load() {
    return api("entries").then(function (r) {
      if (r.status === 401) { all = []; $("list").textContent = ""; show("login"); $("pw").focus(); return; }
      if (r.status === 503 && r.data.error === "setup") {
        var miss = [];
        if (!r.data.db) miss.push("資料庫（DB）");
        if (!r.data.password) miss.push("至少 12 個字的密碼（ADMIN_PASSWORD）");
        $("setupMsg").textContent = "Cloudflare 上還缺：" + miss.join("、") + "。設定後要重新部署一次才會生效。";
        show("setup"); return;
      }
      if (!r.ok) throw 0;
      all = r.data.entries;
      $("nSubs").textContent = r.data.subscribers;
      $("nAll").textContent = r.data.total;
      show("app"); render();
      if (r.data.total > all.length) msg("只顯示最新 " + all.length + " 筆，全部共 " + r.data.total + " 筆。");
    }).catch(function () {
      if ($("app").hidden) { show("loading"); $("loading").textContent = "讀取失敗，請重新整理頁面。"; }
      else msg("連線失敗，請再試一次。");
    });
  }

  function rows() {
    var q = $("q").value.trim().toLowerCase();
    return all.filter(function (e) {
      return (tab === "all" || e.kind === tab) && (!q || (e.email + " " + Object.values(e.data).join(" ")).toLowerCase().indexOf(q) >= 0);
    });
  }
  function render() {
    $("nNew").textContent = all.filter(function (e) { return !e.done; }).length;
    var tabs = $("tabs"); tabs.textContent = "";
    ["all"].concat(Object.keys(KIND)).forEach(function (k) {
      var n = k === "all" ? all.length : all.filter(function (e) { return e.kind === k; }).length;
      var b = el("button", "", (KIND[k] || "全部") + " " + n);
      b.type = "button"; b.setAttribute("aria-pressed", String(k === tab));
      b.addEventListener("click", function () { tab = k; msg(""); render(); });
      tabs.appendChild(b);
    });
    var list = $("list"), r = rows(); list.textContent = "";
    r.forEach(function (e) { list.appendChild(item(e)); });
    $("empty").hidden = r.length > 0;
    $("empty").textContent = all.length ? "沒有符合的紀錄。" : "還沒有人填表單。";
    $("csv").disabled = $("copy").disabled = !r.length;
  }
  function item(e) {
    var li = el("li", "item" + (e.done ? " done" : "")), m = el("div", "meta");
    m.appendChild(el("b", "", KIND[e.kind] || e.kind)); m.appendChild(el("span", "", when(e.created)));
    li.appendChild(m);
    if (e.email) { var a = el("a", "mail", e.email); a.href = "mailto:" + encodeURIComponent(e.email); li.appendChild(a); }
    var dl = el("dl");
    Object.keys(e.data).forEach(function (k) { dl.appendChild(el("dt", "", k)); dl.appendChild(el("dd", "", e.data[k])); });
    if (dl.children.length) li.appendChild(dl);
    var acts = el("div", "acts"), d = el("button", "btn sm", e.done ? "改回未處理" : "標為已處理"), x = el("button", "btn sm", "刪除");
    d.type = x.type = "button";
    d.addEventListener("click", function () { act(e, e.done ? "undone" : "done", d); });
    x.addEventListener("click", function () { if (confirm("永久刪除" + (e.email ? " " + e.email + " 的" : "") + "這筆紀錄？刪除後無法復原。")) act(e, "delete", x); });
    acts.appendChild(d); acts.appendChild(x); li.appendChild(acts);
    return li;
  }
  function act(e, action, btn) {
    btn.disabled = true; msg("");
    api("entries", { id: e.id, action: action }).then(function (r) {
      if (!r.ok && r.status !== 401) throw 0;
      return load();
    }).catch(function () { btn.disabled = false; msg("沒有成功，請再試一次。"); });
  }

  // 開頭是 = + - @ 的內容前面加上 '，避免試算表把它當公式執行
  function cell(v) { v = String(v == null ? "" : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
  $("csv").addEventListener("click", function () {
    var r = rows(), keys = [];
    r.forEach(function (e) { Object.keys(e.data).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var lines = [["時間", "類型", "Email", "已處理"].concat(keys)].concat(r.map(function (e) {
      return [when(e.created), KIND[e.kind] || e.kind, e.email, e.done ? "是" : "否"].concat(keys.map(function (k) { return e.data[k]; }));
    }));
    var a = el("a"), u = URL.createObjectURL(new Blob(["\ufeff" + lines.map(function (l) { return l.map(cell).join(","); }).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.href = u; a.download = "ailabtw-" + (KIND[tab] || "全部") + "-" + new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" }) + ".csv";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
    msg("已下載 " + r.length + " 筆，可用 Excel 或 Google 試算表打開。");
  });
  $("copy").addEventListener("click", function () {
    var s = []; rows().forEach(function (e) { if (e.email && s.indexOf(e.email) < 0) s.push(e.email); });
    if (!s.length) { msg("這份清單沒有 Email。"); return; }
    navigator.clipboard.writeText(s.join("\n")).then(function () { msg("已複製 " + s.length + " 個 Email。寄給多人時請放在「密件副本」。"); }, function () { msg("無法複製，請改用下載。"); });
  });
  $("q").addEventListener("input", function () { msg(""); render(); });
  $("reload").addEventListener("click", function () { msg(""); load(); });
  $("logout").addEventListener("click", function () { api("logout", {}).then(function (r) { if (!r.ok) throw 0; return load(); }).catch(function () { msg("登出失敗，請再試一次。"); }); });
  $("loginForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = this, m = f.querySelector(".msg"), b = f.querySelector("button"); m.textContent = ""; b.disabled = true;
    api("login", { password: $("pw").value }).then(function (r) {
      if (r.ok) { $("pw").value = ""; return load(); }
      m.textContent = r.status === 429 ? "錯太多次了，請 15 分鐘後再試。" : r.status === 401 ? "密碼不對。" : "登入失敗，請再試一次。";
    }).catch(function () { m.textContent = "連線失敗，請再試一次。"; }).then(function () { b.disabled = false; });
  });
  load();
})();
