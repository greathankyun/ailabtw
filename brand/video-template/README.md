# AILab_TW 直式影片版型

IG Reels 用，1080×1920、30fps，用 Remotion（React）製作。目前內容是「每週 GitHub 趨勢」系列（八段＋結尾，約 45 秒），做新影片時照著改；第一支教學影片的寫法在 git 歷史（`claude/reels-cover` 分支）。

> **這個 repo 是公開的。** 錄音樣本、旁白音檔、影片成品都不要放進來（`.gitignore` 已擋）。畫面和文字不出現信箱、帳號密碼、病人、醫院或其他未公開的專案名稱。

## 給 Hank：怎麼開始

在 AILab Project 選 **Work locally**，然後說：

> 用 `brand/video-template` 的 IG 影片版型做一支，主題是＿＿。

生圖（Codex）和你的聲音都在你的電腦上，所以要在電腦上跑，電腦不能睡眠。

## 給 Claude：製作流程

1. **確認範圍**：複述主題、長度、分工，缺的資訊用選擇題問（一次最多 4 題）。Hank 同意才開始。
2. **腳本**：每段一個重點，語速約每秒 5～6 字。先請 Codex 挑毛病再修。
3. **樣張**：先給一張教學畫面和一張結尾，Hank 同意後才做整支。
4. **圖片**：由 Codex 生成（`gpt-image` skill），用 `public/images/` 現有的圖當參考，維持同一風格。小圖示用 `lucide-react`。logo 用 `public/brand/mark.png` 原檔，不重畫。
5. **旁白**：Hank 要求用他的聲音時，用本機的 `hank-voice` skill，原速、不放慢。每段存成 `public/voice/01.wav`、`02.wav`…，唸錯只重做那一段。結尾那句用 seed 7 效果最好。
6. **對字幕**：用 `hank-voice` 的 `align.py` 產生 `src/timing.json`。
7. **檢查**：請 Codex 看各段截圖挑錯，修正後輸出；再確認旁白沒漏字、字幕對得上、沒有東西重疊。
8. **首圖**：每支影片都要做一張專用首圖，不從影片畫面截（見下方「首圖」）。
9. **交件**：成品影片和首圖一起給 Hank 看。發文由 Hank 自己決定。

沒有旁白檔時會自動靜音，可以先看畫面。

## 要改哪些檔案

| 檔案 | 內容 |
|---|---|
| `src/scenes.tsx` | 每一段的畫面和動畫（`S1`～`S8`），新影片主要改這裡 |
| `src/series.json` | 系列名稱與這一期涵蓋的日期 |
| `src/outro.tsx` | 結尾自我介紹，通常不用改 |
| `src/theme.ts` | 顏色、換段空檔（`LEAD`＋`TAIL`）；每段秒數 `DUR` 由 `timing.json` 自動算 |
| `src/captions.json` | 每段字幕怎麼斷句 |
| `src/timing.json` | 每句字幕的開始秒數（由 `align.py` 產生，不手改） |
| `src/glyphs.json` | 要預先載入的字，`glyphs.mjs` 自動產生，不手改 |
| `src/cover.json` | 首圖的標題、插圖檔名、角色標籤，每支影片都要改 |
| `src/cover.tsx` | 首圖版面，通常不用改 |
| `src/Root.tsx` | 段落順序；增減段落時要改 `all`，並讓 `DUR` 的編號一致 |
| `src/ui.tsx` | 共用零件：標題列、字幕、logo、彈出動畫 |

- 換段空檔約 0.35 秒（Hank 2026-12-27 要求 0.3～0.4 秒），音檔頭尾靜音要先剪掉。
- 結尾目前是編號 `09`。段落數改變時，`src/outro.tsx` 裡的編號、`src/Root.tsx`、字幕和音檔編號要一起改。

## 首圖（Hank 2026-12-27 定案）

IG 主頁格子只顯示 9:16 畫面中間的 3:4（y=240～1680），版面已經把重點放在這個範圍內。

1. 改 `src/cover.json`：標題兩行，每行最多 6 個字，寫看完影片能得到什麼，不誇大。標籤可以留空 `[]`。
2. 插圖由 Codex 生成（`gpt-image` skill），存成 `public/images/cover-編號.png`：橫式 4:3、透明背景、一組大主體、臉要大、沒有文字；底部可以平切，會被黑色桌面蓋住。參考圖用 `cover-01.png` 和要出現的角色。
3. 輸出後縮到寬 182px 檢查標題讀不讀得到，插圖邊緣有沒有雜點。
4. 底色只用米白和黑，橘色只當標題底線。

## 每週 GitHub 趨勢（Reels＋輪播）

1. 讀「AI 趨勢週報」最新一期，選 1 個大事＋1～2 個專案。週報的說法要回官方來源重查，標明「未經官方核對」的不能直接用。
2. 腳本：提問 → 發生什麼事（兩段）→ 三個做法 → 另一個專案 → 留言關鍵字 → 固定結尾。全長 40～45 秒。
3. 輪播在 `../templates/carousel-weekly-github.html`，和影片共用 `public/images` 的插圖；在 `templates` 執行 `node render.js weekly-github`。
4. Reels 和輪播各寫一則文案，不要一樣。留言關鍵字承諾的東西要先做好。

## 風格規則

- 底色米白 `#FCF1E2`、文字墨黑 `#171512`、重點橘 `#FE5300`；Claude 陶土橘 `#D97757`、Codex 青綠 `#108573`、錯誤標記紅 `#D92D20`。
- 卡片用小圓角、墨黑框、硬陰影（不模糊）。標題兩行，第二行加橘色螢光筆底線。
- 中文 Noto Sans TC 900、英文品牌名 Archivo 900。中文字由程式疊上，不畫進圖片。
- 插圖是柔和霧面 3D 黏土質感、圓潤造型、左上柔光，不含文字與商標。
- **IG 安全範圍**：最上 250px、最下 340px 會被 IG 介面蓋住，不放內容。
- 示意介面標示「流程示意」。
- 結尾固定旁白：「我是 Hank，專門把麻煩事做成小工具。追蹤我，下一個可能就是你需要的。」不承諾更新頻率。

## 指令

```bash
npm ci
npm run studio                        # 預覽
npm run check                         # 檢查程式
mkdir -p out/shots && node shots.mjs out/shots 1.4 12 26 53   # 截圖：後面是秒數
npm run render                        # 輸出 out/film.mp4
npm run cover                         # 輸出 out/cover.png（首圖）
```

Windows 路徑太長時瀏覽器會無法啟動（ENOENT）：把 `node_modules/.remotion` 裡的 `chrome-headless-shell` 資料夾複製到短路徑，再用環境變數 `REMOTION_BROWSER` 指向裡面的 exe。
