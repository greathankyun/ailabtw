/* 網頁風格大全：一覽、分類、搜尋，點開後試改文字和顏色、組提示詞、下載 HTML。資料在 STYLES，畫面在 webstyles/demo/ */
(function () {
  var CATS = ["極簡秩序", "大膽搶眼", "復古年代", "台灣與東方", "材質手感", "未來動態", "生活物件"];
  var STYLES = [
    {"id": "swiss", "cat": 0, "name": "瑞士國際", "en": "Swiss / International", "how": "格線對齊、超大標題、一個紅色", "good": "設計公司、展覽、活動", "bad": "溫馨可愛的品牌", "key": "#E3120B", "p": ["四欄格線從頭用到尾，所有文字靠左、對齊格線，不置中。右側一張跨整欄高的照片，用主色做雙色調。", "標題用粗黑體，字級約螢幕寬的 8%，行距壓到 1。其他文字只用一種小字級，大小差距越懸殊越好。", "只有黑、白、主色三色，沒有圓角、陰影和裝飾。價格用主色放大當成視覺重點。"], "m": "改成單欄，標題仍要佔滿寬度。"},
    {"id": "ma", "cat": 0, "name": "日式留白", "en": "Japanese Ma", "how": "大片空白，一張圖，一行直排", "good": "茶、器物、旅宿、攝影", "bad": "資訊很多的頁面", "key": "#7C2D1E", "p": ["畫面八成是空的。左下放一張小圖，右側一行細明體直排標題，字距拉得很開。", "底色用帶一點暖的灰白，唯一的彩色是一顆很小的主色圓點。", "捲動很慢，每個區塊只放一件事，區塊間距至少 30vh。不加邊框、按鈕底色和圖示。"], "m": "標題維持直排靠右，圖片寬度約六成。"},
    {"id": "bento", "cat": 0, "name": "便當盒格子", "en": "Bento grid", "how": "大小格子拼在一起，每格一個重點", "good": "產品介紹、個人首頁、App", "bad": "長文章", "key": "#FF5C39", "p": ["整頁是一個拼滿的格子版面，間距 12px，格子大小至少有四種。最大格放主圖和標題，壓在圖片左下角。", "每格只講一件事：一個大數字、一張圖、一張小長條圖、一份清單。數字要大到遠遠看得到。", "底色接近黑色，格子用深灰、主色、一個對比色和米白，不要每格都一樣。"], "m": "改成兩欄，主圖和清單跨兩欄。"},
    {"id": "bauhaus", "cat": 0, "name": "包浩斯", "en": "Bauhaus", "how": "圓、方、三角加三原色", "good": "設計課程、建築、展覽", "bad": "需要大量照片的網站", "key": "#D7261E", "p": ["版面由正方形格子組成，每格是一個純幾何圖形：圓、四分之一圓、三角、半圓，用紅黃藍黑和米白。", "標題跨三格，用粗黑體，靠下對齊。其中一格的圓形裡放照片。", "圖形之間不留縫，不加陰影和漸層。滑過格子時圖形旋轉 90 度。"], "m": "改成兩欄方格，標題放最上方。"},
    {"id": "museum", "cat": 0, "name": "美術館展牆", "en": "Gallery wall", "how": "往右走，一件一件看作品", "good": "作品集、攝影、藝術品", "bad": "要快速比價的商店", "key": "#9A7B3F", "p": ["整頁是一面橫向展開的白牆，下緣露出一條地板。滾輪往下時畫面往右走，也能用手指滑。", "作品裱在有白邊的黑框裡，掛在同一條視線高度，間距很寬，頂端有柔和的打光。", "每件旁邊有一張小小的說明牌：名稱、材質、價格。字小、字距寬。"], "m": "維持橫向滑動，一次只看到一件。"},
    {"id": "mono", "cat": 0, "name": "單色到底", "en": "Monochrome", "how": "整頁只用一個顏色的深淺", "good": "品牌形象、活動、個人頁", "bad": "需要顏色分類的內容", "key": "#1F6B4A", "p": ["整頁只用主色這一個色相，深淺分成五階。照片也轉成同色的雙色調，看起來像印在同一張紙上。", "左右對半：左邊大標題和文字，右邊滿高的照片。", "標題和底色的對比至少 4.5:1，用最淺的那一階。不准出現第二個顏色。"], "m": "照片移到下半部，標題在上。"},
    {"id": "textindex", "cat": 0, "name": "純文字索引", "en": "Text index", "how": "像目錄一樣的表格，滑過才出現圖", "good": "作品集、檔案庫、型錄", "bad": "第一次來就要被說服的銷售頁", "key": "#0000EE", "p": ["整頁是一張表格：編號、名稱、類別、價格，每列一條細線。沒有首圖，也沒有大標題。", "滑鼠移到某一列時，對應的圖片跟著游標出現，離開就消失。", "只用一種字級，黑字白底，連結用瀏覽器預設的藍。欄位對齊格線。"], "m": "隱藏跟著游標的圖，點一列展開圖片。"},
    {"id": "brutal", "cat": 1, "name": "粗獷主義", "en": "Brutalism", "how": "灰底粗黑線，字大到快擠出去", "good": "音樂、潮牌、個人宣言", "bad": "醫療、金融等要安心感的服務", "key": "#FF2B00", "p": ["灰底、8px 黑色粗框線，區塊直接黏在一起。標題字級約螢幕寬的 16%，行距小於 1，允許貼到邊緣。", "照片轉成高對比黑白，直接塞滿格子。清單每一列都是超大字，滑過整列變成主色。", "不要圓角、陰影、漸層和過場動畫，狀態直接切換。"], "m": "所有格子改成單欄，字級維持誇張。"},
    {"id": "neobrutal", "cat": 1, "name": "新粗獷", "en": "Neo-brutalism", "how": "鮮豔色塊、黑邊、硬陰影", "good": "新創產品、課程、小工具", "bad": "高級精品", "key": "#FFD400", "p": ["每個區塊都是鮮豔純色，3px 黑邊，加上向右下 8px 的實心黑色陰影，不模糊。", "按鈕滑過時往陰影方向移動並蓋住陰影，像真的被按下去。", "底色用淡紫，搭配黃、粉紅、天藍、綠。字體用圓而粗的黑體。"], "m": "卡片單欄排列，陰影縮到 5px。"},
    {"id": "maximal", "cat": 1, "name": "極繁主義", "en": "Maximalism", "how": "花紋疊花紋，滿到不能再滿", "good": "節慶、餐廳、時尚", "bad": "閱讀為主的網站", "key": "#F4236B", "p": ["畫面不留白：背景鋪滿重複的插圖花紋，前面再放三個拱門形圖框，每個圖框的邊框顏色不同。", "標題用粗明體加兩層不同顏色的錯位陰影，壓在正中央。底部一條跑馬燈寫清單。", "至少用五個高彩度的顏色，但標題後面要壓一層底色，確保讀得到。"], "m": "拱門改成兩個，標題放最上方。"},
    {"id": "bigtype", "cat": 1, "name": "一字一屏", "en": "Giant type", "how": "往下捲，一次只看一個字", "good": "開場頁、宣言、倒數活動", "bad": "訪客只想查資料的頁面", "key": "#FF4B12", "p": ["標題拆開，每個字獨佔一個螢幕，字級約螢幕高的 85%，正中央。底色和字色每一頁互換。", "用 scroll-snap 一次停一格，右下角顯示目前是第幾個字。", "全部字看完後接一張滿版圖，最後一頁才是清單和資訊。"], "m": "字級改用螢幕寬的 90%。"},
    {"id": "acid", "cat": 1, "name": "酸性設計", "en": "Acid graphics", "how": "液態金屬、螢光黃綠、黑底", "good": "派對、電子音樂、潮流活動", "bad": "長輩使用的服務", "key": "#C6FF00", "p": ["黑底上有會慢慢流動的液態金屬紋理，用 SVG feTurbulence 加光照濾鏡做，不用圖片。", "標題傾斜，填入同樣的金屬質感。照片只用黑和螢光主色兩色，歪斜擺放，角落疊一個爆炸星形。", "資訊放在螢光色塊裡，黑字，緊湊排列。"], "m": "標題放最上面，照片和資訊依序往下。"},
    {"id": "memphis", "cat": 1, "name": "曼菲斯", "en": "Memphis", "how": "波浪線、三角、圓點亂跳", "good": "兒童活動、甜點、創意市集", "bad": "正式的企業官網", "key": "#FF5FA2", "p": ["淺色底鋪小圓點，散放波浪線、三角形、鋸齒、半圓和條紋方塊，角度都不一樣。", "主要文字放在微微傾斜的白色方塊裡，黑色粗框，背後一塊錯位的彩色方塊。照片裁成圓形。", "顏色用粉紅、青綠、黃、紫配黑線。圖形滑過時輕輕轉動。"], "m": "圖形減到四個，避開文字。"},
    {"id": "comic", "cat": 1, "name": "美式漫畫", "en": "Comic panels", "how": "整頁分鏡，用對話框說話", "good": "遊戲、活動、故事型介紹", "bad": "嚴謹的說明文件", "key": "#FFDE00", "p": ["整頁是一張漫畫：大小不同的分鏡格，粗黑框，其中一條格線是斜的。", "大標題放在對話框裡。一格只放超大的狀聲字，填主色底、紅字黑邊、有角度。", "左上角的旁白條用主色底寫時間或地點。照片加半調網點。清單也放進一格。"], "m": "一格一列，狀聲字放大到佔滿那一格。"},
    {"id": "deco", "cat": 2, "name": "裝飾藝術", "en": "Art Deco", "how": "金線、拱形、放射光芒", "good": "酒吧、飯店、婚禮", "bad": "年輕隨性的品牌", "key": "#D9B262", "p": ["墨綠底，從中央往外的細金線放射光芒。正中一個拱形圖框，三層同心金線。", "左右對稱：左邊店名和標題，右邊菜單，每項中間用細線隔開。", "只用墨綠、金、米白。數字用裝飾感強的 Art Deco 字體，外圍再包一圈細金框。"], "m": "改成單欄置中，拱形圖在標題下方。"},
    {"id": "y2k", "cat": 2, "name": "千禧水感", "en": "Y2K Aqua", "how": "果凍按鈕、水滴、天空藍", "good": "懷舊活動、美妝、音樂", "bad": "嚴肅的內容", "key": "#3E7BFF", "p": ["天空藍到淡紫的底，漂著幾顆半透明水珠。按鈕像果凍：上半亮、下半深，有一道高光。", "面板是半透明白色，圓角 24px，內側一圈白光。標題用藍色金屬漸層。", "數字用未來感的寬體字。按鈕按下時往內縮。"], "m": "面板改成單欄，水珠減少。"},
    {"id": "geocities", "cat": 2, "name": "個人首頁年代", "en": "1999 homepage", "how": "表格、彩虹分隔線、訪客計數", "good": "懷舊企劃、樂團、惡搞活動", "bad": "要讓人信任的商店", "key": "#FFFF00", "p": ["像 1999 年的個人首頁：深藍星空背景重複鋪滿，中間一個立體邊框的表格，黑底。", "頂端跑馬燈歡迎詞，標題用洋紅和黃，彩虹色分隔線，最新消息閃爍但一秒一次以內。", "底部有訪客計數器和簽名留言板的按鈕，按下去數字會加一。"], "m": "表格改成單欄，保留跑馬燈。"},
    {"id": "terminal", "cat": 2, "name": "終端機", "en": "CRT terminal", "how": "綠字黑底，打指令看內容", "good": "工程師、資安、遊戲", "bad": "不熟電腦的客人", "key": "#5CFF8F", "p": ["整頁是一台舊終端機：黑底、螢光色等寬字、細掃描線、字有微微光暈。", "訪客可以打字輸入指令，也有按鈕可以直接點：清單、時間、點餐、清空。回應一個字一個字打出來。", "照片轉成單色加掃描線。輸入錯誤時列出可用的指令。"], "m": "指令按鈕放大，照片放最上面。"},
    {"id": "vapor", "cat": 2, "name": "蒸氣波", "en": "Vaporwave", "how": "紫紅落日、格線地板", "good": "音樂、夜店、復古遊戲", "bad": "白天感的健康品牌", "key": "#FF71CE", "p": ["畫面上半是深紫天空和一顆被橫條切開的橘粉色落日，下半是往遠方延伸的青色格線地板，格線緩慢向前移動。", "標題用粗明體白字，加粉紅和青色左右錯位。照片站在地平線上。", "格線用 CSS perspective 加 repeating-linear-gradient 做，不用圖片。"], "m": "落日縮小，標題放在落日前面。"},
    {"id": "seventies", "cat": 2, "name": "七〇年代條紋", "en": "70s stripes", "how": "橘棕色彩虹條紋彎過整頁", "good": "咖啡、唱片、露營", "bad": "科技硬體", "key": "#E4572E", "p": ["奶油色底，一組四條平行的彩色條紋從畫面右上彎下來，再沿著底部橫過整頁。條紋顏色用磚紅、橘、芥末黃、青綠。", "照片裁成直立的膠囊形，條紋從後面繞過。", "標題用胖胖的圓黑體，深棕色，靠左。不用純黑和純白。"], "m": "條紋改成從照片後面往下繞。"},
    {"id": "midcentury", "cat": 2, "name": "世紀中期", "en": "Mid-century modern", "how": "放射星形、斜切色塊", "good": "家具、咖啡店、旅遊", "bad": "需要很多照片的商店", "key": "#E08E2B", "p": ["左邊淺灰綠底放文字，右邊深青色底放照片，照片轉成同色系。中間用一塊斜切的芥末橘接起來。", "左上角一個放射星形時鐘圖案，細長的針交錯長短，尾端有小圓。", "標題用輕的無襯線字，菜單兩欄，下面一條細線。"], "m": "照片移到底部，星形留在右上角。"},
    {"id": "rpg", "cat": 2, "name": "像素遊戲", "en": "Pixel RPG", "how": "對話框、選項、血條", "good": "遊戲、互動介紹、活動報名", "bad": "只想快速看價格的人", "key": "#FFE066", "p": ["整頁是一個像素遊戲畫面：滿版場景圖，用 image-rendering: pixelated。底部深藍白框的對話框，文字逐字出現。", "右側有選項，用滑鼠或上下鍵選，選了之後對話和狀態跟著變。左上角顯示名稱和狀態條。", "框線用 4px 直角，字體用像素字，中文用粗黑體。"], "m": "選項放在對話框上方，字級不小於 16px。"},
    {"id": "letterpress", "cat": 2, "name": "活版印刷", "en": "Letterpress", "how": "木活字，墨色不均", "good": "書店、工作室、手工品牌", "bad": "高科技產品", "key": "#A3261B", "p": ["紙色底，標題每個字是一顆獨立的活字方塊：有的黑底反白、有的只有外框、一個用主色，每顆稍微歪一點、高低不齊。", "用 SVG 濾鏡做出墨色不均和邊緣缺角。", "下方三欄：店名框、一張木刻感的黑白圖、清單，中間用粗細雙線分隔。"], "m": "活字換行排列，下方改單欄。"},
    {"id": "signage", "cat": 3, "name": "台灣老招牌", "en": "Taiwan signage", "how": "招牌大小錯落，直的橫的都有", "good": "小吃店、市集、地方活動", "bad": "極簡風格的品牌", "key": "#E2231A", "p": ["畫面像一整面騎樓外牆，掛滿大小不同的招牌：橫的大紅底黃字、直的黃底紅字、直的綠底白字、白底藍字。", "每塊招牌有白色粗框和實心陰影，字塞到快滿，用粗黑體和手寫感的字混搭。", "菜單是一塊白底紅框的價目表。底部一條紅黃相間的帆布。"], "m": "保留一直一橫兩塊大招牌，其他依序往下。"},
    {"id": "almanac", "cat": 3, "name": "日曆紙", "en": "Tear-off calendar", "how": "像農民曆，一天撕一張", "good": "餐廳、節氣活動、每日更新", "bad": "內容不隨日期變的網站", "key": "#C8102E", "p": ["整頁是一疊日曆紙，只用主色和黑兩色印刷。中間是今天的日期，數字超大，自動帶入當天。", "上方寫年月和星期，左右各一行直排文字，下方分成「宜」「忌」和菜單三格，用雙線隔開。", "點一下就把今天撕掉，紙張旋轉落下，露出明天，宜忌內容跟著換。"], "m": "日期縮小，宜忌兩欄，菜單在下。"},
    {"id": "neon", "cat": 3, "name": "夜市霓虹", "en": "Neon night", "how": "燈管字、暗巷、會閃一下", "good": "夜市、酒吧、宵夜", "bad": "白天營業的診所或公司", "key": "#FF2D6F", "p": ["深色磁磚牆，所有文字都是霓虹燈管：白色字芯加三層同色光暈，不同招牌用不同顏色。", "大標題在中間，每隔幾秒閃一下。菜單放在黃色燈管框裡，旁邊一個會移動的箭頭。", "照片也用燈管框起來。光暈只用 text-shadow 和 box-shadow。"], "m": "由上到下排：店名、標題、菜單、照片。"},
    {"id": "temple", "cat": 3, "name": "廟會", "en": "Temple festival", "how": "大紅、金框、左右對聯", "good": "節慶活動、地方特產、年節檔期", "bad": "冷靜的科技產品", "key": "#B8141A", "p": ["大紅底，左右兩根深紅金框的柱子，各寫一句直排對聯，字數要一樣。", "正上方一塊藍底金字的匾額放店名，底下是金色大標題，再來是金框和綠框包著的主圖。", "兩側掛會輕輕搖的燈籠。菜單是一排直式籤條，尾端尖角。頂端一條彩色紋樣。"], "m": "柱子變窄，燈籠拿掉，籤條並排四張。"},
    {"id": "showa", "cat": 3, "name": "昭和喫茶", "en": "Showa kissaten", "how": "木框、奶油色、圓窗照片", "good": "咖啡店、甜點、老派餐廳", "bad": "快節奏的電商", "key": "#B23A2B", "p": ["深色木紋背景上放一張奶油色大菜單，外框是木邊加一圈細金線，圓角。", "左邊店名用主色膠囊標籤，標題用胖胖的圓黑體。右邊照片裁成正圓，白邊加主色外圈。", "底下四格菜單卡，價格用復古花體數字，深綠色。"], "m": "圓形照片放最上面，菜單改成兩欄。"},
    {"id": "brush", "cat": 3, "name": "水墨", "en": "Ink wash", "how": "墨字直排，紙上暈開", "good": "茶、書法、文化活動", "bad": "色彩鮮明的兒童產品", "key": "#B5261E", "p": ["宣紙白底，水墨主圖放右下，邊緣用遮罩淡出，融進紙裡。", "標題直排靠左，字級約螢幕高的 23%，邊緣用 SVG 濾鏡做出毛筆的不平整。旁邊一枚主色印章放店名。", "底部一筆橫掃的墨痕。菜單在右上直排。全頁只有黑、灰和印章的紅。"], "m": "標題縮小靠左上，主圖在下方佔滿寬度。"},
    {"id": "scroll", "cat": 3, "name": "直排卷軸", "en": "Vertical-text scroll", "how": "中文直排，從右往左展開", "good": "餐廳、茶、展覽、文學", "bad": "英文或數字很多的內容", "key": "#C8371F", "p": ["整頁是一幅橫向展開的卷軸，高度固定等於螢幕。文字用 writing-mode: vertical-rl 直排，從最右邊開始，往左讀。", "滑鼠滾輪往下時，畫面往左移動；也能用滑鼠拖曳和方向鍵。底部放一條細進度線。", "開場佔滿一個螢幕：直排大標題在右，主圖從左邊淡入。接著是文字、整面高的圖、深色底的項目區（每個項目像一塊掛著的木牌，輕輕搖晃）、另一張圖、結尾。", "用一種古典明體，底色選淡灰綠色紙感，深藍文字，主色只用在印章和進度線。"], "m": "手機開場把圖片移到下半部，標題放上方。"},
    {"id": "glass", "cat": 4, "name": "玻璃擬態", "en": "Glassmorphism", "how": "毛玻璃面板浮在照片上", "good": "天氣、音樂、App 介紹", "bad": "背景很素的網站", "key": "#FF8A3D", "p": ["滿版照片當背景，色彩稍微加強。內容放在兩塊毛玻璃面板裡，用 backdrop-filter: blur(22px)，靠下排列，露出照片主體。", "玻璃邊緣左上亮、右下暗，圓角 30px，陰影很柔。後面有一團緩慢移動的主色光。", "文字加淡淡的陰影，確保在亮的地方也讀得到。"], "m": "照片露出上方三分之一，面板疊在下面。"},
    {"id": "clayui", "cat": 4, "name": "黏土", "en": "Claymorphism", "how": "圓鼓鼓的面板，按下去會彈", "good": "兒童、教育、可愛的 App", "bad": "法律或金融", "key": "#FF8E72", "p": ["每個元件都像一塊捏過的黏土：圓角 40px 以上，外陰影柔和，內側上方有亮光、下方有暗影。", "底色用薄荷綠，面板用奶油、粉紅、天藍、淡紫、鵝黃，每塊不同色。", "滑過時往上彈，按下時縮小一點，彈性曲線要明顯。字體用圓體。"], "m": "菜單改成兩欄，間距縮小。"},
    {"id": "neumo", "cat": 4, "name": "新擬物", "en": "Neumorphism", "how": "同色凸起和凹陷，像真的按鍵", "good": "計算機、控制面板、播放器", "bad": "文字很多的頁面", "key": "#E8703A", "p": ["背景和元件是同一個淺灰藍，只靠兩道陰影分出凸起和凹陷：左上白、右下灰藍。", "菜單每一項是一顆凸起的按鍵，點下去變成凹陷，並把價格加總到下方的凹槽裡。", "主色只用在被選中的文字和總計。文字顏色要夠深，不能跟著變淡。"], "m": "圓形圖片放最上面，按鍵單欄。"},
    {"id": "papercut", "cat": 4, "name": "紙雕層次", "en": "Paper cut-out", "how": "一層一層的紙，會跟著游標移動", "good": "繪本、展覽、環保議題", "bad": "資料密集的後台", "key": "#F2784B", "p": ["畫面由五層剪紙疊成：最遠是天空和月亮，再來是山，中間是主圖，最前面兩層從上下包過來。", "每層用 SVG 畫出不規則的切邊，加上往下的柔和陰影。滑鼠移動時，越前面的層移動越多。", "標題像厚紙板，下緣有兩三道紙的厚度。菜單是幾張小紙條。"], "m": "圖層照舊，紙條改成兩列。"},
    {"id": "collage", "cat": 4, "name": "剪貼拼貼", "en": "Scrapbook collage", "how": "報紙剪字、拍立得、膠帶", "good": "旅行、日記、手作品牌", "bad": "正式的公司簡介", "key": "#F7D046", "p": ["牛皮紙底，標題每個字都是從不同印刷品剪下來的方塊：底色、字體、大小、角度都不一樣。", "照片做成拍立得，貼半透明膠帶，下面有手寫說明，散落在四周，彼此稍微重疊。", "資訊寫在一張主色便條紙上。所有東西都有一點歪，陰影很近。"], "m": "拍立得留一張，便條紙放最下面。"},
    {"id": "risoweb", "cat": 4, "name": "孔版印刷", "en": "Risograph", "how": "兩色錯版、網點、疊色", "good": "小誌、展演、獨立品牌", "bad": "要呈現商品真實顏色的商店", "key": "#FF48B0", "p": ["只用三種墨色：主色、藍、黃，用 mix-blend-mode: multiply 疊印，重疊的地方產生新顏色。", "標題用藍色印一次、主色再印一次，錯開幾個像素。背景有一個主色網點大圓和一個黃色圓。", "照片轉成單一藍色。底色是有點黃的白紙。"], "m": "圖片放中間滿版，菜單在下。"},
    {"id": "chalk", "cat": 4, "name": "黑板手寫", "en": "Chalkboard", "how": "粉筆字，空白處可以畫", "good": "咖啡店、補習班、每日特餐", "bad": "高級或科技感的品牌", "key": "#FFE27A", "p": ["木框黑板，墨綠底帶一點擦過的痕跡。文字用手寫字體，套 SVG 濾鏡做出粉筆的顆粒。", "左邊標題和一張粉筆畫，右邊菜單，品名和價格用點線連起來。", "最上面疊一層透明畫布，訪客用滑鼠就能畫粉筆線，但不能擋住連結。粉筆色用白、黃、粉紅、淺藍。"], "m": "改成單欄，仍可上下捲動。"},
    {"id": "blueprintweb", "cat": 4, "name": "工程藍圖", "en": "Blueprint", "how": "藍底白線，每個東西都標尺寸", "good": "建築、產品開發、教學", "bad": "情感訴求的品牌", "key": "#1648A0", "p": ["主色藍底，鋪大小兩層格線，外面一圈白框，分成圖面、材料表、底部標題欄，像真的工程圖。", "主圖是白線圖，加上尺寸線、圓形放大標記和引線說明。", "菜單改叫材料表，營業時間放進標題欄。文字用等寬字，全部只有白和藍。"], "m": "圖面在上，材料表在下，標題欄兩欄。"},
    {"id": "stitch", "cat": 4, "name": "刺繡織品", "en": "Stitched fabric", "how": "布料、縫線、鈕扣", "good": "手作、童裝、居家用品", "bad": "冷調的科技品牌", "key": "#C8453B", "p": ["亞麻布底紋，每塊面板是一片布：細斜紋、柔和陰影，內側一圈白色虛線像縫線。", "面板用磚紅、深藍、青綠、芥末、橄欖、紫，右上角一顆有四個孔的鈕扣。", "布紋全部用 repeating-linear-gradient 做。字體用圓體，白字。"], "m": "面板單欄，菜單兩欄。"},
    {"id": "zoom", "cat": 5, "name": "穿越鏡頭", "en": "Scroll-through depth", "how": "往下捲，鏡頭就往畫面深處飛", "good": "作品發表、活動、品牌故事", "bad": "要快速查資料的網站", "key": "#FFB84D", "p": ["整頁是一條往深處走的隧道，不是往下排的區塊。用一個固定在畫面上的舞台（position: sticky、perspective 約 900px），外層高度約 900vh，把捲動距離換成鏡頭前進的距離。", "圖片散在左右兩側不同深度，稍微轉向中間。鏡頭靠近時圖片放大，擦過畫面邊緣後淡出。中間留給文字，一次只出現一句。", "依序出現：大標題、兩到三張圖、一句介紹、再幾張圖、重點清單、結尾資訊。", "鏡頭移動要有一點慣性，滑鼠移動時畫面輕微偏移。背景用很深的單色，讓圖片發亮。"], "m": "手機保留同樣效果，圖片寬度約 84vw。"},
    {"id": "canvas", "cat": 5, "name": "無限畫布", "en": "Infinite canvas", "how": "往任何方向拖都沒有盡頭", "good": "攝影、插畫、商品型錄", "bad": "有固定閱讀順序的內容", "key": "#1537FF", "p": ["整頁是一張可以往上下左右無限拖曳的畫布，沒有捲軸。把一塊 12 欄 10 列的拼貼版面往四邊重複，移出畫面的磚塊從另一側接回來。", "磚塊大小不一、緊密相鄰，間距 12px：多數是圖片，中間最大的一塊只放大標題，另外有一塊黑底清單和一塊主色底的資訊。", "拖曳放手後有慣性，也支援滾輪和方向鍵。點圖片放大，再點一下關閉；拖曳時不能誤觸放大。", "底色用很淺的冷灰，直角，不加陰影。"], "m": "手機把整塊版面縮到約四成，用手指拖。"},
    {"id": "ring", "cat": 5, "name": "旋轉展台", "en": "3D ring", "how": "圖卡繞著標題轉，前後穿插", "good": "新品、菜單、作品精選", "bad": "超過十五件的大量商品", "key": "#D8F24B", "p": ["整頁只有一個畫面，不捲動。十張直式圖卡圍成一個 3D 圓環慢慢旋轉，巨大的單行標題站在圓環中間。", "圖卡轉到後面時在標題後方並變暗，轉到前面時蓋過標題。做法是同一圈卡片分成前後兩層，標題夾在中間。", "可以左右拖曳，放手後有慣性，再慢慢回到自動旋轉。左下角即時顯示最前面那張卡的名稱和說明。", "背景接近黑色，標題用主色，字級自動縮放到剛好一行。"], "m": "手機圖卡寬度約 34vw，其他相同。"},
    {"id": "hud", "cat": 5, "name": "科幻介面", "en": "Sci-fi HUD", "how": "瞄準環、掃描線、數據跳動", "good": "遊戲、科技發表、活動倒數", "bad": "溫暖手感的品牌", "key": "#38E1FF", "p": ["深色底加細格線，正中央是圓形主圖，染成主色，一條掃描線上下移動。外面兩圈不同樣式的環反方向慢慢轉。", "四個角落各放一塊切角的資訊面板：標題、即時跳動的數字、幾條能量條、清單。", "全部只用主色的深淺加白色標題。數字用等寬字。"], "m": "只留標題和清單兩塊面板。"},
    {"id": "cyber", "cat": 5, "name": "賽博龐克", "en": "Cyberpunk", "how": "雨夜街景、黃字、訊號故障", "good": "遊戲、電競、音樂", "bad": "長文閱讀", "key": "#FCEE0A", "p": ["滿版雨夜霓虹街景，左側壓暗。標題巨大，主色黃，上下兩段用青色和紅色錯位，每幾秒跳動一次。", "面板切掉右下角，紅色細框，數字用青色。店名是斜切的黃色標籤。", "故障效果要短，大部分時間文字清楚可讀，使用者關閉動態時完全停掉。"], "m": "背景改放主體的臉，面板滿寬。"},
    {"id": "aurora", "cat": 5, "name": "極光漸層", "en": "Aurora gradient", "how": "光在黑夜裡慢慢流動", "good": "音樂、冥想、AI 產品", "bad": "印刷感的品牌", "key": "#7CFFCB", "p": ["接近黑色的底，三團不同顏色的大光斑，用 filter: blur(70px) 和 screen 混合，十幾秒緩慢移動變形。", "中央只有細字大標題、一張小圓圖和一行說明。", "菜單不用框，品名小、數字大，橫排一列。光斑要避開文字最亮的區域。"], "m": "菜單改成兩欄。"},
    {"id": "marquee", "cat": 5, "name": "跑馬大字", "en": "Kinetic marquee", "how": "一排排大字往不同方向跑", "good": "活動、音樂節、潮牌", "bad": "需要慢慢讀的內容", "key": "#00D26A", "p": ["畫面分成六條橫列，每列都是超大的字，左右方向交錯無限跑動，字中間夾膠囊形的小圖。", "每列底色不同：主色、黑、白、黃，高度剛好填滿螢幕。", "滾輪捲動或移動滑鼠會讓速度變快，放開後慢慢回到原速。重複內容要接得上，看不出接縫。"], "m": "字級不變，一次只看到兩三個字。"},
    {"id": "torch", "cat": 5, "name": "手電筒", "en": "Spotlight reveal", "how": "整頁是黑的，游標就是燈", "good": "懸疑活動、展覽、酒吧", "bad": "需要一眼看完的頁面", "key": "#FFC46B", "p": ["整頁全黑，滑鼠或手指的位置是一圈主色的光，只照亮附近的照片和文字。", "標題平常只看得到很暗的輪廓，被照到才發亮。清單的每一項被照到時點亮。", "還沒移動之前，光會自己慢慢繞一圈，讓人知道可以玩。頂端寫一句操作說明，永遠看得到。"], "m": "用手指拖曳照亮。"},
    {"id": "stack", "cat": 5, "name": "疊卡捲動", "en": "Stacking cards", "how": "往下捲，一張蓋過一張", "good": "產品特色、作品、菜單", "bad": "很短的內容", "key": "#FF6A3D", "p": ["每個區塊佔滿一個螢幕，用 position: sticky 固定在頂端，下一張從下面蓋上來，上緣有大圓角。", "被蓋住的那張同時縮小到 92% 並變暗，做出一疊卡片的感覺。", "每張一個純色底，左邊大標題、說明和價格，右邊圓角大圖。相鄰兩張顏色要差很多。"], "m": "文字在上，圖片填滿剩下的空間。"},
    {"id": "cinema", "cat": 5, "name": "電影黑幕", "en": "Cinematic", "how": "上下黑邊、字幕、一幕一幕換", "good": "品牌故事、影片、旅宿", "bad": "商品很多的商店", "key": "#E6C48A", "p": ["上下各一條黑邊，中間是滿版照片，緩慢推近，每五秒溶接到下一張。", "第一幕是電影片名：主色明體大字，字距很寬。之後每一幕底下出現一句字幕，像對白。", "上方黑邊放店名和時間，下方放「下一幕」按鈕和幕數。介紹內容都用對白講。"], "m": "照片對準主體，字幕不小於 18px。"},
    {"id": "receipt", "cat": 6, "name": "收據", "en": "Receipt", "how": "長長一張收據，會自己算錢", "good": "餐廳、小店、點餐頁", "bad": "沒有價格的服務", "key": "#F05A28", "p": ["主色滿版底，中間一張白色收據從上面一格一格印出來，上下是鋸齒邊。", "收據內容：店名、時間、黑白小圖、品項、虛線、合計、條碼。日期用當下時間。", "每個品項可以加減數量，合計即時更新。左邊放大標題，右邊一句操作說明。"], "m": "標題在上，收據滿寬。"},
    {"id": "chat", "cat": 6, "name": "聊天室", "en": "Chat interface", "how": "像傳訊息一樣問問題", "good": "客服、個人介紹、常見問題", "bad": "需要一次看到全部的型錄", "key": "#3BA55D", "p": ["整頁就是一個聊天畫面：上方頭像和名稱，中間訊息，下方幾顆問題按鈕。", "訪客點一個問題，右邊出現主色的對話泡泡，對方先顯示輸入中，再回答。回答可以是文字或照片。", "內容先寫好六組以內的問答，不接真的 AI。不要假裝是真人即時回覆。"], "m": "聊天畫面佔滿整個螢幕。"},
    {"id": "boarding", "cat": 6, "name": "登機證", "en": "Boarding pass", "how": "票根、條碼、從哪裡到哪裡", "good": "活動票券、旅遊、邀請函", "bad": "長篇內容", "key": "#0B5FFF", "p": ["淺灰藍底，中間一張橫式登機證，主票和票根之間是虛線，上下有半圓缺口。", "上方主色條放名稱。大標題下面用超大字寫起點和終點，中間點線，例如「餓」到「飽」。", "時間、座位、公休改寫成發車、座位、停駛。票根放菜單和條碼。"], "m": "票根移到下方，虛線改成橫的。"},
    {"id": "cover", "cat": 6, "name": "雜誌封面", "en": "Magazine cover", "how": "人像滿版，刊名壓在上面", "good": "個人品牌、時尚、專訪", "bad": "沒有好照片的網站", "key": "#ffffff", "p": ["整個螢幕是一張雜誌封面：一張滿版人像或主體照片，刊名用粗明體橫跨整個寬度。", "左下是主標題和兩行小標，右下是其他文章的標題清單，斜體數字。", "文字全部白色，上下加漸暗讓字讀得清楚。不加框、不加按鈕底色。"], "m": "照片對準臉，標題和清單往下排。"},
    {"id": "citymap", "cat": 6, "name": "捷運路線圖", "en": "Transit map", "how": "每一站是一個項目", "good": "流程介紹、城市活動、課程地圖", "bad": "只有一兩項內容的頁面", "key": "#E4002B", "p": ["右邊是一張捷運路線圖：四條不同顏色的粗線，只走水平、垂直和 45 度，轉角圓滑。", "每個項目是一個車站，白色圓點黑框。點車站，左邊面板換成那一站的圖片和說明，圓點變成主色。", "左邊固定面板放大標題。車站可以用鍵盤選。站名要避開線條。"], "m": "說明在上，地圖在下。"},
    {"id": "flap", "cat": 6, "name": "翻牌時刻表", "en": "Split-flap board", "how": "字一格一格翻出來", "good": "活動時程、菜單、車站主題", "bad": "句子很長的內容", "key": "#FFC400", "p": ["黑底，像車站的翻牌顯示器。每個字獨立一格，中間有一道橫縫，字粗而大。", "載入時每格快速翻過幾個隨機字，再停在正確的字，從左到右依序停。按「再翻一次」可以重播。", "第一列是標題，用主色，其他列是品名、價格、狀態，欄位對齊。右上角是現在時間。"], "m": "隱藏狀態欄，字格縮小。"},
    {"id": "tarot", "cat": 6, "name": "塔羅牌", "en": "Tarot cards", "how": "四張牌，翻開看今天吃什麼", "good": "選品推薦、心理測驗、活動", "bad": "客人要一次比較全部的時候", "key": "#D8B25C", "p": ["深紫底，中間四張直式牌，背面是金線的放射圖案。點一下用 3D 翻面，露出插畫、牌名和對應的品項。", "牌名用太陽、月亮、星星、愚者，品項寫在下面。金色只用在線條和標題。", "載入後先自動翻開一張當示範，滑過其他牌會微微抬起。"], "m": "兩張一列。"},
    {"id": "desk", "cat": 6, "name": "桌面視窗", "en": "Desktop OS", "how": "網站做成一台舊電腦，視窗能拖能關", "good": "個人網站、作品集、遊戲", "bad": "嚴肅的公司或政府網站", "key": "#3B2FB8", "p": ["整個網站做成一台 90 年代電腦的桌面，不捲動。背景是一張全螢幕的圖，內容都放在視窗裡。", "四個視窗：歡迎（大標題和一顆按鈕）、相簿（上一張、下一張）、清單（表格，滑過整列變色）、時鐘（顯示現在是否營業）。", "視窗可以拖曳、關閉、點一下移到最前面。右上角有桌面圖示可以重新打開，底部工作列列出所有視窗，並有一顆「排整齊」按鈕。", "外框用灰色和 2px 立體邊線，直角，不用圓角和模糊陰影。使用中的視窗標題列才用主色。"], "m": "手機把視窗縮小並上下錯開，仍然能拖曳。"},
    {"id": "news", "cat": 6, "name": "報紙頭版", "en": "Newspaper front page", "how": "老中文報紙的直排頭條", "good": "電子報、活動公告、品牌故事", "bad": "圖片很少又字數很少的頁面", "key": "#B3151B", "p": ["整頁是一張老中文報紙的頭版。右側是黑底白字的直排報頭，旁邊是整欄高的直排大標題，再往左是主照片和文章。", "所有區塊用 1px 黑線隔開，最外面是雙線框，沒有留白的縫隙，也沒有圓角和陰影。用 CSS Grid 排成大小不同的格子。", "內文用 writing-mode: vertical-rl 直排，清單用橫排加點線。左下角放一塊主色底的小廣告。報頭下方顯示今天的日期。", "照片全部轉成高對比黑白，主色只出現在副標和小廣告。字體用粗明體。"], "m": "手機把報頭和大標題並排放在最上面，其他區塊改成單欄。"},
    {"id": "luxury", "cat": 6, "name": "精品黑金", "en": "Quiet luxury", "how": "黑、細金線、慢", "good": "珠寶、飯店、無菜單料理", "bad": "平價促銷", "key": "#C9A56A", "p": ["第一屏是壓暗的滿版照片，中間一行極細的明體大標題，字距拉到 0.3em。下方一條金色細線往下引導。", "往下是左右兩欄，留白至少 18vh。左圖右文，菜單每項一條細線，數字用細長的襯線體。", "只用黑、暖灰白、金。沒有按鈕底色，沒有圓角。"], "m": "改單欄，字距縮小。"},
    {"id": "kawaii", "cat": 6, "name": "軟萌可愛", "en": "Kawaii", "how": "粉紅、圓點、貓耳卡片", "good": "甜點、文具、寵物", "bad": "專業顧問服務", "key": "#FF8FB8", "p": ["粉紅底加白色大圓點，頂端一條粉白相間的遮雨棚，下緣是圓弧。", "標題用圓體，外面一圈粗白邊加淡粉陰影。主圖裁成不規則的圓團形狀，白色粗邊。", "菜單卡是白色圓角，頂端有兩個小貓耳，滑過會跳起來歪一下。"], "m": "菜單兩欄，耳朵保留。"}
  ];
  var $ = function (id) { return document.getElementById(id); }, root = location.href.split("#")[0].split("?")[0];
  var DEF = { name: "橘貓麵舖", title: "半夜也有一碗熱的" }, cur = null, cat = -1, opened = false, dlg = $("wsTry"), box = $("wsBox"), frame = $("wsFrame"), dev = innerWidth < 800 ? "m" : "d";
  var f = { name: $("wsName"), title: $("wsTitle"), key: $("wsKey"), topic: $("wsTopic") };
  function val(k) { return f[k].value.trim() || DEF[k]; }
  function shown() { return [].filter.call(document.querySelectorAll("#wsList li"), function (l) { return !l.hidden; }).map(function (l) { return l.dataset.id; }); }

  // 一覽：分類和搜尋
  $("wsCats").innerHTML = ["全部"].concat(CATS).map(function (c, i) { return '<button type="button" data-c="' + (i - 1) + '" aria-pressed="' + (i === 0) + '">' + c + "</button>"; }).join("");
  $("wsList").innerHTML = STYLES.map(function (s) { return '<li data-id="' + s.id + '"><a href="#' + s.id + '"><img src="../img/webstyles/' + s.id + '.webp" alt="" width="640" height="400" loading="lazy"><b>' + s.name + "</b><span>" + s.how + "</span></a></li>"; }).join("");
  function filter() {
    var q = $("wsFind").value.trim().toLowerCase(), n = 0;
    document.querySelectorAll("#wsList li").forEach(function (l, i) { var s = STYLES[i], ok = (cat < 0 || s.cat === cat) && (!q || (s.name + s.en + s.how + s.good + CATS[s.cat]).toLowerCase().indexOf(q) > -1); l.hidden = !ok; if (ok) n++; });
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
    ["name", "title"].forEach(function (k) { doc.querySelectorAll("[data-f=" + k + "]").forEach(function (e) { if (e.textContent !== val(k)) e.textContent = val(k); }); });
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
      var d = new DOMParser().parseFromString(t, "text/html"); paint(d); d.title = val("name");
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
