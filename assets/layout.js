/*
 * 共用頁首與頁尾：改選單只要改這裡，所有頁面一起更新。
 * 每頁在 <body> 開頭放 <script src=".../assets/layout.js" data-page="works"></script>
 *   data-page  目前頁面代號，選單會標出來
 *   頁尾由 assets/main.js 呼叫 AILAB_LAYOUT.footer() 放進頁面
 */
(function () {
  var me = document.currentScript, page = me.getAttribute("data-page") || "";
  var base = new URL("../", me.src).href;   // 網站根目錄（GitHub Pages 的子路徑也適用）
  var logo = '<svg class="lockup" viewBox="0 0 3088 552" role="img" aria-label="AILabTW AI造物所"><polygon fill="currentColor" points="317.0,0.0 538.0,0.0 612.0,140.0 612.0,200.0 432.0,200.0 247.0,552.0 0.0,552.0"/><polygon fill="currentColor" points="449.0,235.0 727.0,235.0 889.0,552.0 294.0,552.0 344.0,458.0 557.0,458.0"/><rect fill="#FE5300" x="629.0" y="3.0" width="197.0" height="197.0"/><path fill="currentColor" fill-rule="evenodd" transform="translate(970 43) scale(1.7148)" d="M368.0 255.7C368.0 251.1 367.7 240.5 367.3 232.2L366.7 217.2L370.3 215.6C376.2 213.2 382.9 208.1 386.1 203.8L389.0 199.7L389.0 163.8L389.0 128.0L376.5 128.0L364.0 128.0L364.0 107.5L364.0 87.0L397.8 87.2L431.5 87.5L431.8 142.4L432.0 197.3L438.8 203.9C446.7 211.7 453.6 215.3 466.3 218.3L475.5 220.5L556.2 220.4L637.0 220.4L636.4 225.4C636.1 228.2 635.1 237.0 634.1 245.0L632.5 259.5L549.5 259.5L466.5 259.5L458.0 257.6C442.3 254.2 429.4 248.1 420.3 239.7L416.1 235.8L408.3 242.2C397.2 251.2 374.2 264.0 369.1 264.0L368.0 264.0L368.0 255.7ZM778.6 243.3L772.7 223.6L774.5 222.5C775.5 222.0 780.4 218.8 785.4 215.6L794.5 209.6L805.6 198.6L816.6 187.5L822.9 178.0C840.1 151.9 851.1 118.2 854.5 81.2L855.2 74.0L851.8 74.0L848.3 74.0L847.0 82.8C841.1 122.8 820.6 160.9 790.7 187.0C785.7 191.4 781.3 194.6 780.9 194.2C780.5 193.8 777.6 187.0 774.6 179.2C771.5 171.3 768.8 164.4 768.5 164.0C768.2 163.5 763.6 165.1 758.2 167.5L748.5 171.9L748.2 217.0L748.0 262.0L728.0 262.0L708.0 262.0L708.0 225.0C708.0 204.6 707.9 188.0 707.7 188.0C707.5 188.0 697.6 191.4 685.7 195.5L664.1 202.9L663.6 197.7C662.0 182.6 660.1 159.6 660.4 159.3C660.5 159.1 671.2 155.7 684.1 151.7L707.5 144.4L707.8 117.2L708.0 90.0L701.7 90.0L695.3 90.0L694.6 94.8C692.5 110.8 689.4 128.0 688.5 128.0C688.0 128.0 681.2 126.2 673.5 124.1L659.5 120.3L659.6 118.4C659.6 117.3 660.9 108.9 662.3 99.5C665.7 77.7 666.8 66.5 668.0 40.7C668.6 29.1 669.1 19.5 669.3 19.4C669.5 19.2 676.3 19.9 684.5 20.8L699.5 22.6L699.1 35.3L698.8 48.0L703.4 48.0L708.0 48.0L708.0 25.0L708.0 2.1L723.2 1.8C731.6 1.6 740.6 1.6 743.2 1.8L748.0 2.1L748.0 25.1L748.0 48.0L757.5 48.0L766.9 48.0L767.2 63.2L767.5 78.5L771.9 69.5C780.2 52.5 789.5 26.5 795.0 5.3L796.1 1.0L798.3 1.0C799.5 1.0 807.5 1.9 816.0 3.0C824.5 4.1 832.1 5.0 832.8 5.0C834.7 5.0 834.3 7.8 830.5 19.0C828.6 24.7 827.0 29.8 827.0 30.2C827.0 30.6 849.8 31.1 877.8 31.2L928.5 31.5L928.5 128.0L928.5 224.5L926.6 231.3C922.1 247.6 911.0 257.2 893.5 260.0L886.5 261.2L869.0 260.3L851.6 259.5L848.8 241.0C847.3 230.9 846.0 221.3 845.8 219.7L845.5 216.8L862.7 216.6L879.8 216.5L882.4 214.1C883.8 212.7 885.4 210.0 886.0 208.1L887.0 204.5L887.0 139.2L887.0 74.0L885.0 74.0L883.0 74.0L883.0 80.8C883.0 88.4 880.7 113.0 879.0 123.5C869.1 186.4 840.3 231.8 793.2 258.6C789.0 261.0 785.3 263.0 785.0 263.0C784.6 263.0 781.7 254.1 778.6 243.3ZM953.0 260.5C953.0 260.2 955.2 252.5 958.0 243.3C963.7 223.9 966.3 212.3 968.5 195.7L970.0 183.9L970.0 96.1L970.0 8.2L1020.2 7.6C1047.9 7.2 1074.2 6.7 1078.8 6.4L1087.0 5.8L1087.0 25.4L1087.0 45.0L1081.2 45.1C1078.1 45.2 1061.1 45.5 1043.5 45.9L1011.5 46.5L1011.5 58.0L1011.5 69.5L1047.8 69.8L1084.0 70.0L1084.0 123.5L1084.0 177.0L1047.6 177.0L1011.3 177.0L1010.5 188.2C1009.4 206.7 1003.3 237.2 997.2 255.0L995.3 260.5L974.2 260.8C962.5 260.9 953.0 260.8 953.0 260.5ZM1104.0 259.9C1080.4 257.0 1071.0 255.5 1071.0 254.7C1071.0 254.2 1072.4 250.7 1074.1 246.9C1087.9 215.3 1097.2 183.5 1099.9 157.8L1101.0 148.1L1101.0 79.7L1101.0 11.3L1117.2 10.6C1145.4 9.4 1188.6 5.4 1213.2 1.6L1222.0 0.3L1222.4 1.9C1223.0 4.0 1229.0 38.2 1229.0 39.7C1229.0 40.3 1227.9 41.0 1226.7 41.4C1219.9 43.1 1153.4 50.0 1143.9 50.0C1143.3 50.0 1143.1 56.4 1143.2 65.2L1143.5 80.5L1189.8 80.8L1236.0 81.0L1236.0 101.5L1236.0 122.0L1224.5 122.0L1213.0 122.0L1212.8 191.2L1212.5 260.5L1191.8 260.8L1171.0 261.0L1170.8 191.8L1170.5 122.5L1156.9 122.2L1143.3 121.9L1142.6 138.7C1141.0 178.4 1134.7 207.8 1119.9 245.5L1113.9 261.0L1112.2 260.9C1111.3 260.8 1107.6 260.4 1104.0 259.9ZM0.6 253.8C1.3 251.3 20.0 203.1 45.5 138.0C61.8 96.5 84.7 37.0 88.8 26.0L90.8 20.5L129.3 20.2L167.8 20.0L169.5 24.2C170.4 26.6 177.3 44.2 184.7 63.5C192.1 82.8 203.7 112.7 210.5 130.0C227.9 174.6 245.9 221.0 252.4 238.0C255.4 246.0 258.2 253.3 258.5 254.2L259.2 256.0L225.7 256.0L192.3 256.0L189.7 248.8C186.4 239.5 176.6 210.7 175.0 205.8L173.8 202.0L129.5 202.0L85.2 202.0L81.2 213.2C79.1 219.4 74.9 231.6 71.9 240.2L66.5 256.0L33.2 256.0L-0.1 256.0L0.6 253.8ZM272.3 138.2L272.5 20.5L298.5 20.5L324.5 20.5L324.8 138.2L325.0 256.0L298.5 256.0L272.1 256.0L272.3 138.2ZM456.9 207.6C456.7 207.4 456.6 188.5 456.8 165.6L457.0 124.0L539.0 124.0L621.0 124.0L621.0 159.8L620.9 195.5L619.7 201.5L618.4 207.5L537.9 207.8C493.6 207.9 457.2 207.8 456.9 207.6ZM579.0 165.0L579.0 156.0L538.5 156.0L498.0 156.0L498.0 165.0L498.0 174.0L538.5 174.0L579.0 174.0L579.0 165.0ZM158.0 155.6C158.0 154.0 146.1 119.2 136.0 91.1L129.7 73.8L128.7 75.5C127.9 77.1 118.8 102.6 105.3 141.7C102.5 149.6 100.5 156.2 100.8 156.5C101.1 156.8 114.1 157.0 129.7 157.0L158.0 157.0L158.0 155.6ZM780.9 144.2C792.8 132.2 800.9 120.7 807.4 106.9C811.7 97.6 818.0 79.2 818.0 75.8L818.0 74.0L814.2 74.0L810.3 74.0L808.4 78.2C805.9 83.8 797.7 96.8 789.9 107.6L783.7 116.3L782.4 114.4C781.6 113.3 777.3 107.4 772.8 101.3L764.5 90.0L756.2 90.0L748.0 90.0L748.0 109.5C748.0 120.2 748.3 129.0 748.8 129.0C749.2 129.0 753.1 127.6 757.5 126.0C761.9 124.4 765.8 123.0 766.2 123.0C766.7 123.0 767.0 126.5 767.0 130.8C767.0 142.6 768.2 155.0 769.3 155.0C769.8 155.0 775.0 150.2 780.9 144.2ZM1037.3 138.4L1045.0 137.7L1045.0 122.4L1045.0 107.0L1028.0 107.0L1011.0 107.0L1011.0 122.3C1011.0 130.8 1011.3 138.0 1011.7 138.3C1012.5 139.2 1027.4 139.2 1037.3 138.4ZM442.0 96.5L442.0 79.0L481.5 78.9C503.2 78.8 521.6 78.7 522.2 78.6L523.5 78.5L523.5 70.0L523.5 61.5L505.5 61.5L487.6 61.5L484.3 68.2C482.5 72.0 480.9 75.0 480.6 75.0C477.5 75.0 444.2 67.5 443.2 66.6C443.0 66.3 445.7 60.1 449.3 52.8C455.2 40.8 461.7 24.7 466.4 10.3L468.1 5.1L470.8 5.5C472.3 5.7 480.7 6.7 489.5 7.6C498.3 8.5 505.7 9.4 506.0 9.7C506.2 9.9 505.2 13.7 503.8 18.0L501.2 26.0L512.6 26.0L524.0 26.0L524.0 13.5L524.0 1.0L545.0 1.0L566.0 1.0L566.0 13.5L566.0 26.0L595.0 26.0L624.0 26.0L624.0 43.5L624.0 61.0L595.2 61.2L566.5 61.5L566.5 70.0L566.5 78.5L600.8 78.8L635.0 79.0L634.8 96.3L634.5 113.5L538.2 113.8L442.0 114.0L442.0 96.5ZM385.5 57.9C382.3 50.0 376.6 36.6 372.8 28.1C369.1 19.6 366.0 12.4 366.0 12.0C366.0 11.4 411.0 8.6 411.5 9.2C412.2 10.1 436.1 66.2 435.8 66.5C435.3 67.0 406.6 71.0 398.8 71.6L391.4 72.3L385.5 57.9Z"/></svg>';
  var pages = [["works", "作品"], ["guides", "教學"], ["toolbox", "實用工具"], ["lab", "小實驗"], ["services", "服務流程"], ["about", "關於"]];
  var onDesk = { works: 1, guides: 1, toolbox: 1, lab: 1 };   // 首頁桌上已經有的入口
  function link(p) { return '<a' + (page === "home" && onDesk[p[0]] ? ' class="dup"' : "") + ' href="' + base + p[0] + '/"' + (p[0] === page ? ' aria-current="page"' : "") + ">" + p[1] + "</a>"; }

  me.insertAdjacentHTML("afterend", '<header id="hdr"><div class="wrap bar">' +
    '<a class="brand" href="' + base + '" aria-label="AI造物所 首頁">' + logo + "</a>" +
    (page === "home" ? '<nav class="dock" id="dock" aria-label="快速入口"></nav>' : "") +
    '<nav class="main" id="mainNav" aria-label="主要導覽">' + pages.map(link).join('<span class="sep" aria-hidden="true">/</span>') + "</nav>" +
    '<button class="theme-btn" id="themeBtn" type="button" aria-pressed="false" aria-label="切換成深色版面"><svg class="sun" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 1.5v2.2M10 16.3v2.2M1.5 10h2.2M16.3 10h2.2M4 4l1.5 1.5M14.5 14.5 16 16M4 16l1.5-1.5M14.5 5.5 16 4"/></svg><svg class="moon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"/></svg><span class="lbl">深色版</span></button>' +
    '<a class="btn ink sm cta" href="' + base + 'contact/" data-track="nav_contact"' + (page === "contact" ? ' aria-current="page"' : "") + '>洽詢專案 <span class="arrow">↗</span></a>' +
    '<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mainNav" aria-label="開啟選單"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 5h16M2 10h16M2 15h16"/></svg></button>' +
    "</div></header>");

  // 首頁：往下滑一點，桌上的名牌就飛到頂部；滑回最上面再回到桌上。兩邊不會同時出現
  if (page === "home") {
    var rootEl = document.documentElement; rootEl.classList.add("home");
    document.addEventListener("DOMContentLoaded", function () {
      var tags = document.querySelectorAll(".spot"), dock = document.getElementById("dock"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches, up = false;
      tags.forEach(function (t) { var a = document.createElement("a"); a.href = t.href; a.textContent = t.querySelector("span").textContent; dock.appendChild(a); });
      // 每個名牌有自己的進度 x：0 在桌上，1 在頂部。來回都用同一段彈簧動畫，飛到一半改方向也接得上
      var items = [].map.call(dock.children, function (c, i) { return { el: c, tag: tags[i].querySelector("span"), x: 0, v: 0, wait: 0 }; }), raf = 0, last = 0;
      function settle() {
        cancelAnimationFrame(raf); raf = 0;
        items.forEach(function (o) { o.x = up ? 1 : 0; o.v = 0; o.el.style.transform = ""; });
        rootEl.classList.toggle("docked", up); rootEl.classList.remove("flying");
      }
      function fly(t) {
        var dt = Math.min(.034, (t - last) / 1000 || 0), goal = up ? 1 : 0, busy = false, k = 13; last = t;
        items.forEach(function (o) { o.el.style.transform = ""; });
        // 桌面會跟著頁面捲動，所以每一格都重新量位置
        var at = items.map(function (o) { return [o.el.getBoundingClientRect(), o.tag.getBoundingClientRect()]; });
        items.forEach(function (o, i) {
          if ((o.wait -= dt) <= 0) { var e = Math.exp(-k * dt), d = o.x - goal, n = (o.v + k * d) * dt; o.v = (o.v - k * n) * e; o.x = goal + (d + n) * e; }
          if (Math.abs(o.x - goal) > .0015 || o.wait > 0) busy = true;
          var r = at[i][0], f = at[i][1], q = 1 - o.x, y = Math.min(f.top + f.height / 2, innerHeight + f.height);
          o.el.style.transform = "translate(" + (f.left + f.width / 2 - r.left - r.width / 2) * q + "px," + (y - r.top - r.height / 2) * q + "px) scale(" + (1 + (f.width / r.width - 1) * q) + ")";
        });
        if (busy) raf = requestAnimationFrame(fly); else settle();
      }
      function move(first) {
        var now = scrollY > 60; if (now === up) return; up = now;
        if (first === true || calm) return settle();
        items.forEach(function (o, i) { o.wait = raf ? 0 : i * .03; });
        rootEl.classList.add("flying"); rootEl.classList.toggle("docked", up);
        if (!raf) { last = performance.now(); fly(last); }
      }
      addEventListener("scroll", move, { passive: true }); move(true);
    });
  }

  window.AILAB_LAYOUT = {
    base: base,
    footer: function () {
      document.querySelector("main").parentNode.insertAdjacentHTML("beforeend", '<footer><div class="wrap"><div class="foot-row">' +
        '<a class="brand" href="' + base + '" aria-label="AI造物所 首頁">' + logo + "</a>" +
        '<span class="motto">把你的想法，做成 App。</span>' +
        '<nav class="foot-links" aria-label="頁尾連結">' + pages.map(link).join("") +
        '<a href="' + base + 'contact/">專案洽詢</a><a href="' + base + 'contact/#privacy">隱私權說明</a>' +
        '<span class="brk"></span><a href="#" data-social="instagram">Instagram</a><a href="#" data-social="threads">Threads</a><a href="#" data-social="youtube">YouTube</a>' +
        '<a class="mail-text" href="#">Email</a></nav></div>' +
        "<small>© " + new Date().getFullYear() + " AILabTW · AI造物所</small></div></footer>");
    }
  };
})();
