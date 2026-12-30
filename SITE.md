# AILabTW 網站（AI造物所）

多頁品牌官網：「看得到作品、試得到產品、找得到人討論需求」。純 HTML，不需要安裝或建置任何東西。

## 檔案
- `site.js`：**平常唯一需要編輯的檔案**。信箱、表單、社群連結、作品、教學、每週實驗、公開數據都在這裡。圖片與站內連結都從根目錄寫起（例：`img/works/x.jpg`）。
- `assets/layout.js`：共用頁首與頁尾。**改選單只改這裡**。
- `assets/site.css`：共用樣式。
- `assets/main.js`：共用程式，讀 `site.js` 填進各頁，也處理表單。
- `img/scenes/`：Codex 生成的軟陶插圖（WebP）。畫風與規則見 `docs/visual-style.md`。
- `img/works/`：作品的真實截圖（16:9，1280×720 左右的 JPG）。`starvoyager-phone.jpg` 是首屏手機畫面。
- `favicon.svg`、`favicon-180.png`、`og-image.png`：網站圖示和分享預覽圖。

## 頁面
| 網址 | 內容 |
|---|---|
| `/` | 軟陶工作室（`.studio`，桌上的物件是各頁入口）、精選作品（`featured: true`，三件排成一條滿版橫幅，滑到的那件展開；手機左右滑）、通往教學／小實驗／服務流程的入口、IG 與信箱（`#follow`，帳號名稱由 `site.social` 的連結取得，圖在 `img/ig/`）、週報訂閱（`#weekly`） |
| `/works/` | 全部作品，讀 `works`。有 `url` 的一件一個滿版畫面，沒有的收進「準備公開」小卡。單件連結：`/works/#work-<slug>` |
| `/works/starvoyager/` | 星航者介紹頁，附週報表單。可轉動的黑洞在 `assets/blackhole.js`，只有這頁載入；檔頭的授權聲明要保留 |
| `/works/handoff/` | 病房交班系統介紹頁，附候補表單 |
| `/demo/handoff/` | 病房交班系統試玩版。由 `tools/handoff-demo/build.mjs` 產生，**不要直接改**，更新方式見 `tools/handoff-demo/README.md` |
| `/guides/` | 教學列表，讀 `guides`；每篇在 `/guides/<slug>/` |
| `/toolbox/` | 實用工具：列出所有免費工具（選單入口）。由 `tools/styles/build.mjs` 產生，新工具加在該檔的 `toolbox` |
| `/styles/` | AI 圖片風格大全：同一隻橘貓，在圖牆勾 1–6 種一起比（兩種可拖拉）、放大看圖、組提示詞。`#clay,vhs` 可分享比較結果。每種風格一頁 `/styles/<slug>/`，教學在 `/styles/learn/` |
| `/styles/library/` | 風格圖庫：約 2,000 種公開授權的風格，搜尋、分類、放大看圖。出處與授權寫在頁尾，**不能刪** |
| `/styles/maker/` | 提示詞產生器：選項與中英文字在 `assets/style-tools.js` 的 `O`。`?s=<slug>` 可直接帶入風格 |
|  | 以上 `styles/`、`toolbox/` 都由 `tools/styles/build.mjs` 產生，**不要直接改** |
| `/webstyles/` | 網頁風格大全：每種風格配一個適合它的虛構題材，圖片在 `img/webstyles/src/`（Codex 生成）。每種是 `webstyles/demo/<id>.html` 一個獨立網頁，可以試玩、試改名稱／標題／主色，複製提示詞或下載 HTML。清單與提示詞在 `assets/webstyles.js` 的 `STYLES`，縮圖在 `img/webstyles/`（640×400）。示範頁裡 `data-f="name"`、`data-f="title"` 和 `--key` 是可以改的部分 |
| `/lab/` | 每週小實驗（`apps`）、造物週報與候補（`#joinForm`）、許願池（`#wish`）、公開數據（`metrics` 有數字才出現） |
| `/services/` | 三種 App 類型與案例、合作流程（`#process`） |
| `/about/` | 關於工作室 |
| `/contact/` | 洽詢表單、隱私權說明（`#privacy`）。`?ref=作品名` 會帶入「參考作品」 |

舊的一頁式連結（例如 `/#works`、`/#wish`）由首頁開頭的小程式轉到對應頁面。

新增一頁：複製 `about/index.html`，改標題、說明、網址和 `data-page`，再到 `assets/layout.js` 的 `pages` 加一筆。

## 新增或更新作品
在 `works` 加一筆：`slug`（英文）、`name`、`nameEn`、`kind`、`tagline`、`url`、`image`、`featured`。
- `short`、`line`、`brief`、`cover`（選填）：滿版用的短名、首頁一句話、作品頁短說明、底圖。
- 每件作品的配色和大字字體在 `assets/site.css` 的 `.w-<slug>`，沒設定就是黑底白字。大字用特別字體時，`index.html` 和 `works/index.html` 的字體連結也要補上用到的字。
- `url` 留空：作品頁收進「準備公開」小卡，不需要 `image`。
- `waitlist: true`：多一個「加入候補」按鈕，連到 `/lab/?want=<slug>#joinForm` 並先勾好該項目。
- `page`：作品的介紹頁，例如 `works/handoff/`。
- 截圖請用真實畫面；有個資的請改成虛構資料。

## 新增教學
1. 複製 `guides/claude-codex/` 改內容，插圖放 `img/guides/`。
2. 在 `site.js` 的 `guides` 加一筆。
3. `guides/claude-codex/SKILL.md` 的內容也嵌在同資料夾的 `index.html`（一鍵複製用），改一邊時兩邊都要改。

## 風格圖庫的資料
`tools/styles/library.json`：`s` 代號、`z` 中文名、`e` 英文名、`p` 英文特徵、`c` 類別、`o` 特徵的來源（沒寫是 Odysseus，`c` 是 Clio）。圖在 `img/styles/lib/<代號>.webp`（480×270）。圖和英文特徵取自 Odysseus（CC BY 4.0，要標出處並說明改了什麼）。只收授權清楚的來源，有真實人名、品牌、角色的不收。改完執行 `node tools/styles/build.mjs`。

## 新增圖片風格
1. 在 `tools/styles/styles.json` 加一筆：`slug`、`cat`、`name`、`en`、`look`（特徵）、`prompt`、`promptEn`、`good`、`bad`、`fail`、`fix`。
2. 圖由 Codex 以 `img/styles/original.webp` 當參考生成，主角和構圖不變：大圖 `img/styles/<slug>.webp`（1200×900），小圖 `img/styles/thumb/<slug>.webp`（400×300）。
3. 執行 `node tools/styles/build.mjs`。沒有圖的風格不會上架，`sitemap.xml` 會一起更新。
- 提示詞自己寫，不搬別人的圖文，不用在世創作者、動畫公司或角色的名字。教學內容在 `tools/styles/learn.html`。

## 上線前要確認
1. 名單後台：已設定完成（2026-12-27，D1 與密碼都已接上）。設定方式留在下面「名單後台」備查；萬一送不出去，表單會改成讓訪客開郵件程式寄信。
2. 醫師排班系統、財富自由計算機：補上 `url` 和截圖。
3. `site.social`：確認 IG／Threads 帳號名稱。
4. `apps` 裡 3 個 `sample: true` 是範例，第一個真工具上線後刪掉。

## 名單後台
表單資料存在 Cloudflare D1，到 `/admin/` 輸入密碼查看、搜尋、下載、刪除。程式在 `functions/`，資料表會自動建立。

Cloudflare 後台只需設定一次：
1. 建一個 D1 資料庫，名稱 `ailabtw`。
2. Pages 專案 `ailabtw` 的 Settings，在 Bindings 加 D1 database：變數名稱 `DB`，選 `ailabtw`。
3. 同一頁的 Variables and Secrets 加 Secret：名稱 `ADMIN_PASSWORD`，值是至少 12 個字的密碼。換密碼後，舊的登入會全部失效。
4. 重新部署一次才會生效。Production 和 Preview 是分開設定的。

本機測試：`npx wrangler pages dev . --d1 DB --binding ADMIN_PASSWORD=測試用密碼`

## 上線方式
Cloudflare Pages（`main` 分支、根目錄），推上去就自動更新。其他分支會有各自的預覽網址。
