/* 網頁風格大全：一覽、分類、搜尋，點開後試改文字和顏色、組提示詞、下載 HTML。資料在 STYLES，畫面在 webstyles/demo/ */
(function () {
  var CATS = ["極簡秩序", "大膽搶眼", "復古年代", "台灣與東方", "材質手感", "未來動態", "生活物件"];
  var STYLES = [
    {"id": "cinema", "cat": 5, "name": "電影黑幕", "en": "Cinematic", "how": "上下黑邊、字幕、一幕一幕換", "good": "品牌故事、影片、旅宿", "bad": "商品很多的商店", "key": "#E6C48A", "p": ["第一個畫面像電影開場：全黑，中間慢慢打開成寬銀幕，露出一張滿版的夜景照片，上下留黑邊，片名用很細的明體、字距拉寬，放在正中央。", "開場區固定在畫面上約五個螢幕長，分三幕換三張照片：外觀、房間、湯池。第一幕鏡頭朝最亮的一點慢慢推近，後兩幕慢慢拉遠，用淡入接起來。底部一次只出現一句對白式的字幕，下方有時間碼、進度線和第幾幕。", "後段的房價和資訊排成片尾字幕：中線對齊，左邊項目靠右、右邊內容靠左。最後回到同一張照片，只留一句話和一個細框按鈕。", "顏色只有黑、暖白和一個燈光色。沒有圓角、卡片、圖示。"], "m": "手機照樣推近，照片對準主體，字幕不小於 18px。", "as": "霧中旅館"},
    {"id": "swiss", "cat": 0, "name": "瑞士國際", "en": "Swiss / International", "how": "格線對齊、超大標題、一個紅色", "good": "設計公司、展覽、活動", "bad": "溫馨可愛的品牌", "key": "#E4002B", "p": ["整個頁面排在看得見的 12 欄格線上，按一顆按鈕可以把格線打開或關掉。所有文字都對齊某一條欄線，不置中。", "第一個畫面只有文字和一個大紅圓：年會名稱大到佔滿寬度，日期和地點用小字靠在欄線上，圓形壓在標題後面。", "往下是講者和時間表：左邊時間，右邊名字和題目，用細線分隔，不用卡片。", "只用白、黑、一個紅。全頁一種無襯線字，靠大小和粗細分層級，不放圖片和圖示。"], "m": "改成單欄，標題仍要佔滿寬度。", "as": "設計年會"},
    {"id": "neon", "cat": 1, "name": "霓虹燈管", "en": "Neon night", "how": "燈管字、暗巷、會閃一下", "good": "酒吧、唱片、夜生活", "bad": "白天營業的診所或公司", "key": "#FF2E63", "p": ["第一個畫面是一張夜裡的店面照片，上下暗下來。標題用圓體做成燈管字：白色字心，外面三層由小到大的主色光暈，偶爾閃一下。", "往下是一台能用的唱盤：用 CSS 畫黑膠的溝紋和反光。點歌名，唱臂移過去、唱片開始轉，光暈換成那張唱片的顏色。", "音樂用 Web Audio 即時合成三段不同的節奏，不放音檔。再點一次就停。", "底色是帶一點紫的黑。每種燈管顏色只給一個地方用，不要整頁都在發光。"], "m": "照片、唱盤、歌單由上到下排。", "as": "唱片行"},
    {"id": "risoweb", "cat": 4, "name": "孔版印刷", "en": "Risograph", "how": "兩色錯版、網點、疊色", "good": "小誌、展演、獨立品牌", "bad": "要呈現商品真實顏色的商店", "key": "#FF48B0", "p": ["第一個畫面是一張孔版印刷海報：兩行大到快撐滿的標題、一個大黃圓、一個去背的黑白人物。只用粉紅、藍、黃三種墨和米白紙。", "人物印兩次，粉紅一次、藍色一次，錯開十幾個像素，用 mix-blend-mode: multiply 疊出第三種顏色。照片先轉灰階，加網點，再把對比拉到最高。", "標題也錯版印兩次。整頁蓋一層很細的紙張雜點，讓墨色不均勻。", "往下是滿版粉紅的演出名單，團名跟螢幕一樣寬；時間表用粗線分隔；票價是三塊相連的色塊。"], "m": "標題在上，人物在下，票價改成上下排。", "as": "音樂祭海報"},
    {"id": "citymap", "cat": 6, "name": "跟著地圖走", "en": "Scroll-driven map", "how": "往下捲，路線自己往前畫", "good": "導覽、旅行、活動路線、品牌歷程", "bad": "沒有先後順序的內容", "key": "#E5432D", "p": ["整頁是一張用 SVG 畫的城市地圖：米色街廓、白色大路、藍色的河、幾塊綠地，整張稍微轉一個角度。", "往下捲，鏡頭拉近到起點，一條紅線沿著街道慢慢往前畫，鏡頭跟著紅線的前端走。右上角是走了幾公里。", "紅線靠近每個點時，左下角的深色說明卡換成那一站：地名、一句提醒、一小段故事。", "走到終點時地圖拉遠，看得到整條路線，再接報名資訊。鏡頭移動要有一點延遲，才不會晃。"], "m": "說明卡貼在底部，紅線前端保持在畫面上三分之一。", "as": "城市步行導覽"},
    {"id": "blueprintweb", "cat": 4, "name": "工程藍圖", "en": "Blueprint", "how": "藍底白線，每個東西都標尺寸", "good": "建築、產品開發、教學", "bad": "情感訴求的品牌", "key": "#04398D", "p": ["整頁是一張工程藍圖：深藍底、白色細線、淡淡的方格，外面一圈圖框，右下角是圖名、比例、圖號的標題欄。", "主圖是房子的剖面線稿，邊緣融進底色。圖上放四個圓點，點了在左下角說明屋頂、樓梯、客廳、地基。", "往下放一把有刻度的比例尺，再用圖號、案名、坡度、完工年份列成案件表。", "只用藍和白。標題用粗黑體，數字和圖號用等寬字。"], "m": "標題在上，圖在中間，說明和標題欄在下。", "as": "建築事務所"},
    {"id": "desk", "cat": 6, "name": "桌面視窗", "en": "Desktop OS", "how": "網站做成一台舊電腦，視窗能拖能關", "good": "個人網站、作品集、遊戲", "bad": "嚴肅的公司或政府網站", "key": "#FF5B2E", "p": ["整個網站是一台電腦桌面：純色加小圓點的底、右邊一排資料夾、底部一條工作列。", "內容放在視窗裡，視窗可以拖、可以關、點了會跳到最上層，標題列換成那個視窗的顏色。工作列顯示開著的視窗。", "放幾個真的能用的東西：可以畫圖的小畫家、會播八位元音樂的隨身聽、一個字一個字打出來的筆記。", "線條 2.5px 純黑，影子是硬邊的，每個資料夾一種顏色。內容用自嘲的口氣寫。"], "m": "手機把視窗縮小並上下錯開，仍然能拖曳。", "as": "個人工作室"},
    {"id": "ink", "cat": 3, "name": "水墨書法", "en": "Ink wash", "how": "宣紙留白、直排、一顆紅印", "good": "展覽、茶、武俠、傳統工藝", "bad": "要塞很多資訊的頁面", "key": "#B3261E", "p": ["第一個畫面是一整張宣紙：遠山和小舟的水墨畫底部漸漸淡出，和頁面底色接在一起，開頁時像墨一樣從模糊慢慢暈開。標題用毛筆字體直排在右邊，右下角一顆歪一點點的紅印。", "其他全部留白。短句也直排，由右往左讀，句子短，像題字。", "中間放一筆滿版的飛白，墨色上壓一句白字。", "做一塊可以寫字的紙，用 canvas 畫：寫得慢，筆畫粗而濃；寫得快，變細、出現乾刷的空隙。可以換紙，也可以存成圖片。"], "m": "直排標題靠右，印章在右下，寫字區高度約半個螢幕。", "as": "書法展"},
    {"id": "zoom", "cat": 5, "name": "穿越鏡頭", "en": "Scroll-through depth", "how": "往下捲，鏡頭就往畫面深處飛", "good": "作品發表、活動、品牌故事", "bad": "要快速查資料的網站", "key": "#7FE3FF", "p": ["往下捲時，鏡頭往畫面深處飛。固定一個滿版舞台，每個元素有自己的深度，捲動距離換成鏡頭位置，用 translate3d 往鏡頭推近，經過後淡出。", "背景從海面的藍慢慢變成全黑，右下角的大數字顯示現在幾公尺深，左邊一條細線標出位置。", "生物照片用純黑底，以 mix-blend-mode: screen 融進背景，左右交錯出現，旁邊各配一句介紹。", "用 canvas 畫迎面飄來的微粒。滑鼠移動時，整個舞台輕輕跟著偏。"], "m": "手機保留同樣效果，圖片寬度約 84vw。", "as": "深海水族館"},
    {"id": "almanac", "cat": 3, "name": "日曆紙", "en": "Tear-off calendar", "how": "像農民曆，一天撕一張", "good": "餐廳、節氣活動、每日更新", "bad": "內容不隨日期變的網站", "key": "#C4291C", "p": ["整個網站是一本掛在牆上的日曆：上面一條綠色裝訂邊，左半是巨大的紅色日期，右半是一張木刻版畫。", "日期、星期、節氣都用今天的真實日期算出來。下面寫宜和忌，內容用這個行業的玩笑話。", "按「撕掉今天」，這一頁往下翻轉飛走，露出明天，箱子裡的菜也跟著換。", "紙是米白，只用紅和深綠兩色墨，用細線分格，字用很重的明體。"], "m": "日期在上，版畫在下，宜忌兩欄。", "as": "農場直送"},
    {"id": "bento", "cat": 0, "name": "便當盒格子", "en": "Bento grid", "how": "大小格子拼在一起，每格一個重點", "good": "產品介紹、個人首頁、App", "bad": "長文章", "key": "#FF5C39", "p": ["整頁是一面 12 欄的格子牆，間距 14px，圓角 22px。最大格放產品照和兩行大標題，照片往左淡出，讓文字有乾淨的底。", "每格只講一件事，做法都不同：超大數字配電量條、材質特寫、會動的聲波、克重、可以點的顏色、維修說明。不要每格都是圖示加標題加說明。", "聲波那格可以切換降噪和通透，右半邊的波形跟著變大變小。", "底色是暖黑，格子用深灰、米白，主色只給一格和按鈕。數字用緊字距的無襯線字。"], "m": "改成兩欄，主圖佔滿第一個畫面，照片放上半、標題放下半。", "as": "耳機產品頁"},
    {"id": "clay", "cat": 4, "name": "黏土動畫", "en": "Claymation", "how": "圓圓胖胖，按下去會沉", "good": "兒童、教育、零食、玩具", "bad": "法律、金融", "key": "#FFD54A", "p": ["整頁是一個飽和的純色，黏土做的動物角色佔滿右半邊，底色跟照片背景一樣，看不出接縫。標題用很粗的圓體。", "按鈕也像黏土捏的：圓角大、上緣有亮光、下緣有暗邊，按下去會往下沉。", "點角色，牠會跳一下，冒出泡泡，用牠的語言打招呼，聲音用瀏覽器內建的語音。換角色時整頁底色跟著換。", "放一個真的能玩的小測驗：四個字選一個，答對亮綠框，答錯輕輕搖一下，並告訴孩子那個字是什麼。"], "m": "標題在上、角色在下，角色按鈕一列一個。", "as": "兒童語言 App"},
    {"id": "aurora", "cat": 5, "name": "極光漸層", "en": "Aurora gradient", "how": "光在黑夜裡慢慢流動", "good": "音樂、冥想、AI 產品", "bad": "印刷感的品牌", "key": "#7CFFCB", "p": ["整頁背景是一片會動的極光，用 WebGL 片段著色器畫：雜訊決定光帶的高低，往上拉出直條紋，下緣是主色，往上轉成藍和紫。不要用幾團模糊的圓代替。", "第一個畫面只有左下的超細大標題和一句說明。往下捲，極光慢慢變暗。", "放兩個真的能用的東西：一顆跟著吸氣、停住、吐氣放大縮小的光球；三條滑桿調雨聲、海浪、低鳴，聲音用 Web Audio 即時產生。", "再用一條發光曲線畫一整晚的睡眠。全頁不放照片，文字用最細的字重。"], "m": "極光照舊，滑桿和曲線改成單欄。", "as": "睡眠 App"},
    {"id": "comic", "cat": 1, "name": "漫畫分鏡", "en": "Comic panels", "how": "整頁分鏡，格子斜切，狀聲字放大", "good": "遊戲、活動、故事型介紹", "bad": "嚴謹的說明文件", "key": "#FFE100", "p": ["整頁就是漫畫分鏡：粗黑框、格子之間留白溝，第一排的格線斜切，三格大小都不一樣。", "圖是黑白墨線加網點，只多一個黃色。標題放在對話框裡，旁白放在黃色方框裡。", "狀聲字放大、傾斜、粗黑描邊，後面用 repeating-conic-gradient 畫集中線，字輕微抖動。", "故事要連得起來：爆胎、動手修、衝出去。最後兩格才是價目和電話。"], "m": "一格一列，狀聲字放大到佔滿那一格。", "as": "腳踏車急修"},
    {"id": "deco", "cat": 2, "name": "裝飾藝術", "en": "Art Deco", "how": "金線、拱形、放射光芒", "good": "酒吧、飯店、婚禮", "bad": "年輕隨性的品牌", "key": "#D9B262", "p": ["第一個畫面是左右對稱的酒吧照片，中間壓暗，疊上雙層金色細框，四個角做成階梯狀，開頁時線條自己畫出來。", "標題用很重的明體、字距拉寬、金色。數字用裝飾藝術風的英文字體。", "往下用 repeating-conic-gradient 從底部中央放射出金色細線，中間站著「酒單」兩個字。", "酒單分兩欄，每列底下一條金線，中間一顆小菱形。底色是墨綠，最後一段反過來用米白。"], "m": "酒單改成單欄，金框留著。", "as": "飯店酒吧"},
    {"id": "receipt", "cat": 6, "name": "收據", "en": "Receipt", "how": "從印表機吐出來，會自己算錢", "good": "小店、點餐、二手書", "bad": "沒有價格的服務", "key": "#D8412F", "p": ["整個網站是一張剛印出來的收據：頂部固定一台深灰色印表機，一條黑色出紙口，紙從裡面一格一格往下吐。", "內容全部排在紙上：店址、今天的日期時間、大標題、商品、合計、條碼，區塊之間用粗虛線分開，紙的底邊是鋸齒。", "每本書是一列可以點的品項，點了打勾，本數、合計跟著算，最後按鈕會蓋上一個紅色印章。", "英文數字用等寬字，中文用粗黑體。商品說明要像店員隨口說的一句話。"], "m": "紙張寬度約 88%，其他不變。", "as": "二手書店"},
    {"id": "botanical", "cat": 4, "name": "植物圖鑑", "en": "Botanical plate", "how": "手繪標本、學名、雙線框", "good": "園藝、食材、保養品", "bad": "科技產品", "key": "#9B2F1F", "p": ["做成十九世紀的植物圖鑑：米黃紙色，外框是一粗一細的雙線，拉丁學名用古典斜體，品名用很重的明體。", "第一個畫面左邊是兩行大標題，右邊是一整張手繪標本，有花、果實剖面和根。網頁底色直接取自圖的紙色，看不出接縫。", "每種植物一大段，圖文左右交錯。播種、收成、一包幾粒，用兩欄小表格寫清楚。", "最後放深綠底的月曆：點一個月份，能種的亮起來，其他變淡。"], "m": "圖在標題下方，月份改成一列四格。", "as": "種子行"},
    {"id": "cover", "cat": 6, "name": "雜誌封面", "en": "Magazine cover", "how": "人像滿版，刊名壓在上面", "good": "個人品牌、時尚、專訪", "bad": "沒有好照片的網站", "key": "#ffffff", "p": ["第一個畫面就是雜誌封面：滿版人像，刊名用最粗的明體橫跨整個寬度，左下是封面標題，右下是頁碼和文章名。", "往下是內頁：左邊一張滿高的局部照片停在原位，右邊是主色大標題、作者名和兩欄內文，第一個字放大下沉。", "接一張滿版特寫，左下壓一句引言。最後是目錄，每列一條細線、斜體頁碼，滑過時整列往右移。", "白底黑字，加一個從照片衣服取來的顏色。頁碼用高反差的斜體襯線字。"], "m": "封面標題放在底部，內文改成單欄。", "as": "時尚雜誌"},
    {"id": "seventies", "cat": 2, "name": "七〇年代條紋", "en": "70s stripes", "how": "橘棕色彩虹條紋彎過整頁", "good": "咖啡、唱片、露營", "bad": "科技硬體", "key": "#D9532C", "p": ["四條平行的寬色帶：橘紅、橘、黃、藍綠，從右上角彎進來再往左下轉出去，開頁時像畫筆一樣畫出來。用 SVG 路徑做。", "標題用胖胖的圓體，深咖啡色，照片裝在拱形框裡站在畫面底部。英文和數字用七〇年代的粗圓斜體。", "商品名稱像車子的名字，放在不同顏色的長條膠囊裡，價格在右邊。", "放一個可以拉的天數滑桿，旁邊是同心圓的數字盤，拉幾天就告訴你能開到哪。"], "m": "色帶從標題下方繞過，照片在底部。", "as": "露營車出租"},
    {"id": "luxury", "cat": 0, "name": "安靜奢華", "en": "Quiet luxury", "how": "墨綠、細金線、慢", "good": "珠寶、鐘錶、飯店", "bad": "平價促銷", "key": "#B79A62", "p": ["底色是接近黑的墨綠，字用最細的明體，數字用高反差的襯線字。第一個畫面左下是一句短標題，右半是錶面照片，往左融進黑色。", "中間用 SVG 畫一個會走的錶面，顯示現在的真實時間，秒針一秒動八次，看起來是滑過去的。旁邊把時間寫成中文。", "接一張滿版的機芯微距，捲動時照片慢慢移動，右下壓一個巨大的零件數量。", "規格只放四個數字，上面一條金色細線。按鈕只有一條底線，滑過時字距慢慢拉開。"], "m": "照片在上、標題在下，規格改成兩欄。", "as": "獨立製錶"},
    {"id": "collage", "cat": 4, "name": "剪貼拼貼", "en": "Scrapbook collage", "how": "報紙剪字、拍立得、膠帶", "good": "旅行、日記、手作品牌", "bad": "正式的公司簡介", "key": "#E4572E", "p": ["第一個畫面是一張牛皮紙桌面，標題每個字剪成一張不同顏色的紙片，各自歪一點，底下有影子。", "四張照片像拍立得散在桌上，用不同顏色的紙膠帶貼住，膠帶兩端有撕邊。每張都能用滑鼠拖著換位置，拿起來時影子變大。", "照片下面用手寫字寫一句話，要具體，像「船晚了兩小時」。再蓋一個圓形的紅色郵戳。", "下半頁列出每天花了多少、做了什麼，用手寫字和粗點線，不要用卡片。"], "m": "照片改成兩欄排好，不能拖，字片每列三個。", "as": "旅行日記"},
    {"id": "ma", "cat": 0, "name": "日式留白", "en": "Japanese Ma", "how": "大片空白，一張圖，一行直排", "good": "茶、器物、旅宿、攝影", "bad": "資訊很多的頁面", "key": "#7A5A2E", "p": ["第一個畫面是滿版的安靜照片，主角小小地放在右下角，其他全是空白。標題直排，用細明體，放在左上。", "每個畫面只放一件事，段落之間留一整個螢幕的空白。茶單也直排，由右往左讀。", "做一個泡茶計時器：一個細線圓圈，中間是秒數，按一下開始，茶色從底部慢慢漲上來。選不同的茶，秒數跟著換。", "底色直接取自照片的背景色，照片和頁面看不出接縫。不要按鈕底色、陰影、圖示。"], "m": "標題維持直排靠右，圖片寬度約六成。", "as": "茶行"},
    {"id": "rpg", "cat": 2, "name": "像素遊戲", "en": "Pixel RPG", "how": "對話框、選項、血條", "good": "遊戲、互動介紹、活動報名", "bad": "只想快速看價格的人", "key": "#FFCB5C", "p": ["整個網站就是一個可以玩的小遊戲。滿版像素風景當背景，前面有標題和開始按鈕，圖片用 image-rendering: pixelated 保持銳利。", "開始後，下方出現對話框：人名、一個字一個字跑出來的台詞、二到三個選項。上方有燈油格數和背包。", "劇情寫成一張場景表：說話的人、台詞、鏡頭位置、亮度、選項。選擇會影響燈油和道具，走到四種不同結局。", "換場景時背景左右平移、明暗改變。要能用鍵盤選，點一下可以跳過打字。"], "m": "背景改看畫面中段，選項排成單欄。", "as": "文字冒險遊戲"},
    {"id": "brutal", "cat": 1, "name": "粗獷主義", "en": "Brutalism", "how": "灰底粗黑線，字大到快擠出去", "good": "音樂、潮牌、個人宣言", "bad": "醫療、金融等要安心感的服務", "key": "#FF3B14", "p": ["灰色水泥底，所有區塊用 6px 黑線切開，線和線直接相連，沒有間距、圓角、陰影。", "標題用最粗的黑體，字距收到快黏在一起，大到貼著邊框。右邊一格放高反差的黑白照片。", "中間一條橘紅色跑馬燈，字和標題差不多大。商品列整列都是一個按鈕，滑過時黑橘反轉。", "往下一張滿版黑白特寫。顏色只有灰、黑和一個橘紅。"], "m": "所有格子改成單欄，字級維持誇張。", "as": "滑板店"},
    {"id": "terminal", "cat": 5, "name": "終端機", "en": "CRT terminal", "how": "綠字黑底，打指令看內容", "good": "工程師、資安、遊戲", "bad": "不熟電腦的客人", "key": "#4DFF88", "p": ["整頁是一個能用的終端機：黑底、一種螢光綠、等寬字、淡淡的掃描線，背景用 canvas 畫往下掉的字元，要很暗。", "第一個畫面是大標題加閃爍的方塊游標，下面是倒數到下週六早上九點的時間。", "做真的指令列：help、rules、prize、teams、open、clear 都有回應，字一個一個打出來。同時放一排按鈕，不想打字也能用。", "藏一個小謎題：某個檔案裡有提示，算出密碼打進去，就拿到報名碼。打錯指令要有好笑的回應。"], "m": "標題縮小成兩行，指令按鈕換行排列。", "as": "資安競賽"},
    {"id": "papercut", "cat": 4, "name": "紙雕層次", "en": "Paper cut-out", "how": "一層一層的紙，會跟著游標移動", "good": "繪本、展覽、環保議題", "bad": "資料密集的後台", "key": "#FF7A5C", "p": ["第一個畫面是紙做的劇場：布幕先關著，一秒後往兩邊拉開，露出紙雕舞台。上面一排半圓形的幕簷。", "標題像厚紙板剪出來的：米白字，底下疊三層越來越深的米色陰影，再加一層落影。", "每個區塊是一張有撕邊的彩色紙，用 clip-path 剪出不規則邊緣，往上疊在前一張上面，影子落在下面那張。", "滑鼠移動時舞台輕輕位移。按鈕可以把布幕關上或拉開。"], "m": "布幕照舊，場次改成單欄。", "as": "兒童劇團"},
    {"id": "museum", "cat": 0, "name": "美術館展牆", "en": "Gallery wall", "how": "往右走，一件一件看作品", "good": "作品集、攝影、藝術品", "bad": "要快速比價的商店", "key": "#9A7B3F", "p": ["整頁是一面往右走的展牆，下方兩成是地板。滾輪、手指、左右鍵都能帶著往右走，有一點慣性。", "每件作品直接站在地板上，照片用 mix-blend-mode: multiply 融進牆面，影子要自然，瓶、碗、壺的大小要有差別。中間穿插一張裝在白框裡的特寫。", "每件旁邊一張說明牌：短橫線、名稱、一兩句話。話要像作者自己講的，不要形容詞堆疊。", "牆是暖白色，字用細楷體，主色只用在短線、價格和底部的位置線。"], "m": "一個螢幕看一件，說明牌移到上方。", "as": "陶藝家作品"},
    {"id": "hud", "cat": 5, "name": "觀測儀器", "en": "Sci-fi HUD", "how": "瞄準線、星圖、即時數據", "good": "科學館、遊戲、科技發表", "bad": "溫暖手感的品牌", "key": "#FFB454", "p": ["第一個畫面是滿版的天文台夜景，疊一層很細的瞄準線：一個圓、四條線，跟著滑鼠走，旁邊即時顯示方位和仰角。", "中間用 canvas 畫一張圓形星圖，有刻度、方位、幾百顆星和幾個真實星座的連線。拉時間滑桿或直接拖星圖，天空會轉。", "旁邊的數字跟著變：時間、頭頂的星座、看得見的星數。", "最後一整個畫面是慢慢自轉的星系，中間一句話。顏色只有深藍黑、淡藍灰和一個琥珀色，線條都是 1px。"], "m": "瞄準線固定在上半部，星圖滿寬，數字在下。", "as": "天文台"},
    {"id": "y2k", "cat": 2, "name": "千禧水感", "en": "Y2K Aqua", "how": "果凍按鈕、水滴、天空藍", "good": "懷舊活動、美妝、音樂", "bad": "嚴肅的內容", "key": "#FF5FA8", "p": ["背景是天空藍到粉紫的漸層。標題填金屬漸層：深藍、亮藍、白、深藍、紫，中間一條銳利的白線當反光。", "按鈕做成果凍：上半亮、下半深，頂部一條白色高光，底部透光，按下去會縮一下。面板是透明的亮面玻璃。", "三個色號用一滴一滴的水珠表示。點哪一個，全頁主色跟著換，文案也換。", "游標後面冒出小泡泡，用 canvas 畫，慢慢往上飄再消失。"], "m": "面板改成單欄，水珠減少。", "as": "唇蜜新品"},
    {"id": "flap", "cat": 6, "name": "翻牌時刻表", "en": "Split-flap board", "how": "字一格一格翻出來", "good": "活動時程、菜單、車站主題", "bad": "句子很長的內容", "key": "#FFC400", "p": ["第一個畫面就是一塊車站翻牌時刻表。每個字一片黑色牌子，中間一條橫縫，上下半色調略有不同。", "開頁時每片牌子快速翻過幾個字才停在正確的字，由左到右陸續停下。標題也用同樣的牌子，字數改了要自動縮放。", "班次寫時間、往哪裡、月台、狀態。準時用綠字，誤點用紅字。點一列，那列重翻一次。", "下面接一塊滿版黃色，放大大的月台號碼和劃位按鈕，會跟著選的班次換。"], "m": "隱藏月台欄，標題牌每排五個字。", "as": "夜班巴士"}
  ];
  var $ = function (id) { return document.getElementById(id); }, root = location.href.split("#")[0].split("?")[0];
  var cur = null, cat = -1, opened = false, dlg = $("wsTry"), box = $("wsBox"), frame = $("wsFrame"), dev = innerWidth < 800 ? "m" : "d";
  var f = { name: $("wsName"), title: $("wsTitle"), key: $("wsKey"), topic: $("wsTopic") };
  function shown() { return [].filter.call(document.querySelectorAll("#wsList li"), function (l) { return !l.hidden; }).map(function (l) { return l.dataset.id; }); }

  // 一覽：分類和搜尋
  $("wsCats").innerHTML = ["全部"].concat(CATS).map(function (c, i) { return i && !STYLES.some(function (s) { return s.cat === i - 1; }) ? "" : '<button type="button" data-c="' + (i - 1) + '" aria-pressed="' + (i === 0) + '">' + c + "</button>"; }).join("");
  $("wsList").innerHTML = STYLES.map(function (s) { return '<li data-id="' + s.id + '"><a href="#' + s.id + '"><img src="../img/webstyles/' + s.id + '.webp" alt="" width="640" height="400" loading="lazy"><b>' + s.name + "</b><span>" + s.as + "，" + s.how + "</span></a></li>"; }).join("");
  function filter() {
    var q = $("wsFind").value.trim().toLowerCase(), n = 0;
    document.querySelectorAll("#wsList li").forEach(function (l, i) { var s = STYLES[i], ok = (cat < 0 || s.cat === cat) && (!q || (s.name + s.en + s.how + s.as + s.good + CATS[s.cat]).toLowerCase().indexOf(q) > -1); l.hidden = !ok; if (ok) n++; });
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
    ["name", "title"].forEach(function (k) { doc.querySelectorAll("[data-f=" + k + "]").forEach(function (e) { if (e._o == null) e._o = e.textContent; var v = f[k].value.trim() || e._o; f[k].placeholder = e._o; if (e.textContent !== v) e.textContent = v; }); });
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
      var d = new DOMParser().parseFromString(t, "text/html"); paint(d); if (f.name.value.trim()) d.title = f.name.value.trim();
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
