/*
 * AILabTW（AI造物所）網站資料檔
 * ------------------------------------------------------------
 * 這是唯一需要編輯的檔案。改完存檔，網頁會自動更新。
 *
 * site      信箱、表單、社群連結、公開數據
 * apps      每週小 App 實驗（會自動排序、算出貨數、產生候補名單選單）
 * works     作品（首頁精選＋/works/ 全部作品）
 * guides    免費教學（/guides/）
 */

window.AILAB = {
  site: {
    email: "ailabtw88@gmail.com",

    // 表單送出網址。資料存進自己的 Cloudflare 資料庫，到 /admin/ 看（設定見 SITE.md）。
    // 送不出去或留空時，表單會整理好訊息，讓訪客一鍵寄到上面的信箱。
    formEndpoint: "/api/submit",

    // 社群連結。留空會顯示「即將開站」。請確認帳號名稱是否正確。
    social: {
      instagram: "https://www.instagram.com/ailab_tw",
      threads: "https://www.threads.net/@ailab_tw",
      youtube: ""
    },

    // 公開數據（Build in public）。數字留 null 會顯示「—」。
    // 每週更新一次就好，這也是「主力產品進度」那篇貼文的素材。
    metrics: {
      updated: "2026-11-25",
      subscribers: null,   // 名單人數
      paidUsers: null,     // 付費用戶
      mrr: null            // 月經常性收入（NT$）
    }
  },

  /*
   * 每週實驗
   *   id        英文代號，不可重複
   *   name      中文名稱      nameEn  英文名稱
   *   week      第幾週      image   情境插圖 3:2（放 img/scenes/，可留空）
   *   status    "shipped" 已上線 / "building" 製作中 / "idea" 構想
   *   tagline   一句話說明    problem 解決什麼痛點
   *   tags      標籤（陣列）
   *   offer     "free" 免費 / "subscribe" 訂閱 / "template" 模板
   *   price     價格說明，未定價留 ""
   *   demoUrl   試用連結（有的話主按鈕變「免費試用」，沒有就是「加入候補」）
   *   videoUrl  Demo 影片（Reels）連結
   *   sample    true = 範例，會顯示「範例」標記。上線第一個真作品後刪掉範例
   */
  apps: [
    {
      id: "noshow-calculator",
      image: "img/scenes/lab-noshow.webp",
      name: "放鳥損失計算機",
      nameEn: "NoShow Calculator",
      week: 1,
      status: "building",
      tagline: "輸入每月預約數和放鳥率，算出一年白白損失多少錢。",
      problem: "預約制小店知道放鳥很煩，但不知道到底虧多少，也就不會處理。",
      tags: ["美業", "計算機"],
      offer: ["free"],
      price: "",
      demoUrl: "",
      videoUrl: "",
      sample: true
    },
    {
      id: "price-card",
      image: "img/scenes/lab-pricecard.webp",
      name: "價目表產生器",
      nameEn: "PriceCard",
      week: 2,
      status: "idea",
      tagline: "填好服務項目，產生一張可以直接貼在 IG 的價目表。",
      problem: "每次調價都要重新排版，Canva 弄半天，格式還不一致。",
      tags: ["美業", "設計"],
      offer: ["free", "template"],
      price: "",
      demoUrl: "",
      videoUrl: "",
      sample: true
    },
    {
      id: "rebook-ping",
      image: "img/scenes/lab-rebook.webp",
      name: "回訪提醒",
      nameEn: "RebookPing",
      week: 3,
      status: "idea",
      tagline: "客人該回來補色、補睫毛時，自動傳訊息提醒。",
      problem: "老客人忘記回來，店家又不好意思一個個私訊。",
      tags: ["美業", "自動化"],
      offer: ["subscribe"],
      price: "",
      demoUrl: "",
      videoUrl: "",
      sample: true
    }
  ],

  /*
   * 作品（首頁「精選作品」與 /works/）
   *   slug      英文代號，不可重複（之後若做作品詳情頁，網址會是 /works/<slug>）
   *   name      中文名稱      nameEn  英文名稱
   *   featured  true = 放在首頁精選（建議 3 個，依陣列順序）
   *   kind      服務類別："workflow" 工作流程工具 / "learning" 教學與互動模擬 / "experience" 內容與體驗型 App
   *   tagline   一句話用途（卡片上顯示）
   *   url       開啟 App 的網址。留空 = 尚未公開，卡片顯示「即將公開」，按鈕改成「詢問這類工具」
   *   image     16:9 真實截圖（放 img/works/）
   *   line      首頁精選橫幅用的一句話（22 字內，要能排成一行）
   *   short / brief / cover  作品頁滿版用的短名、短說明、底圖；不填就用 name / tagline / image
   *   cta       開啟按鈕文字，預設「開啟 App」
   *   waitlist  true = 開放候補：多一個「加入候補」按鈕，並自動出現在 /lab/ 名單的勾選項目（image 必填）
   *   page      介紹頁位置（例：works/handoff/）。有填的話，作品頁會多一個「看介紹」
   */
  works: [
    {
      slug: "starvoyager",
      line: "駕駛太空船，探索 1:1 真實尺度的太陽系。",
      cover: "img/works/starvoyager-blackhole.jpg",
      brief: "駕駛太空船探索 1:1 真實尺度的太陽系，從太空百科、宇宙故事到巡航觀賞。",
      name: "星航者",
      nameEn: "Starvoyager",
      featured: true,
      kind: "experience",
      tagline: "駕駛太空船探索 1:1 真實尺度的太陽系，從太空百科、宇宙故事到巡航觀賞，邊玩邊學。",
      url: "https://starvoyager.pages.dev",
      page: "works/starvoyager/",
      image: "img/works/starvoyager.jpg"
    },
    {
      slug: "color-match",
      line: "一張素顏照，找出你的四季 12 型。照片不上傳。",
      short: "色彩鑑定",
      brief: "一張素顏照，找出你的四季 12 型。照片只在你的裝置上分析，不上傳。",
      name: "個人色彩鑑定",
      nameEn: "Color Match",
      featured: true,
      kind: "experience",
      tagline: "一張素顏照找出你的四季 12 型，彩妝、髮色、穿搭和飾品都有建議，還能下載 PDF 報告。照片只在裝置上分析，不上傳，也不用註冊。",
      url: "https://color-match-ez8.pages.dev",
      image: "img/works/color-match.jpg"
    },
    {
      slug: "handoff",
      line: "整個病房共用一份交班單，昨天寫過的不用重抄。",
      short: "交班系統",
      brief: "整個病房共用一份交班單，昨天寫過的不用重抄。示範病人全是虛構的。",
      name: "病房交班系統",
      nameEn: "Ward Handoff",
      featured: true,
      kind: "workflow",
      waitlist: true,
      page: "works/handoff/",
      cta: "試玩示範",
      tagline: "同一份交班單多人一起編輯，前一天的在院病人自動帶入，待辦逐項打勾，還能印成 A4。可依科別或單位調整成客製化版本。示範病人全是虛構的。",
      url: "demo/handoff/",
      image: "img/works/handoff.jpg"
    },
    {
      slug: "playlands",
      name: "遊戲群島",
      nameEn: "Playlands",
      featured: false,
      kind: "experience",
      tagline: "17 款原創策略桌遊合集，可裝到手機離線玩，支援 AI 對手、同機多人與線上連線。",
      url: "https://greathankyun.github.io/board-games/",
      image: "img/works/playlands.jpg"
    },
    {
      slug: "duty-scheduler",
      name: "醫師排班系統",
      nameEn: "Duty Scheduler",
      featured: false,
      kind: "workflow",
      tagline: "把值班規則與不可排日期整理成班表，讓使用者能檢查排班結果。",
      url: "",      // 待補：公開網址或操作示範影片
      image: ""     // 待補：用虛構人名的班表截圖（輸入限制＋產出結果）
    },
    {
      slug: "wealth-calculator",
      name: "財富自由計算機",
      nameEn: "Wealth Calculator",
      featured: false,
      kind: "workflow",
      tagline: "調整投入金額與報酬假設，觀察不同條件如何影響資產累積。",
      url: "",      // 待補
      image: ""     // 待補
    }
  ],

  /*
   * 免費教學（/guides/ 列表）
   *   name / tagline   標題與一句話說明
   *   url              教學頁位置（放 guides/<slug>/）
   *   images           卡片插圖，建議 2 張去背圖（放 img/guides/）
   *   cta              按鈕文字，預設「看教學」
   */
  guides: [
    {
      name: "讓 Claude 和 Codex 分工做事",
      tagline: "只跟 Claude 說需求，做圖和看設計就由它去找 Codex。附可複製的設定指令和免費 skill。",
      url: "guides/claude-codex/",
      images: ["img/guides/claude-bot.webp", "img/guides/codex-bot.webp"],
      cta: "看教學、拿 skill"
    },
    {
      name: "自己寫出想要的圖片風格",
      tagline: "八個短單元：拆解風格、照片換風格、做一整組圖。搭配 AI 圖片風格大全，提示詞可以直接複製。",
      url: "styles/learn/",
      images: ["img/styles/thumb/watercolor.webp", "img/styles/thumb/needle-felt.webp"],
      cta: "看教學"
    }
  ]
};
