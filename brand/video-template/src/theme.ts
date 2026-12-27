import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/archivo";
import {continueRender, delayRender} from "remotion";
import cover from "./cover.json";
import script from "./script.json";
export const C = {bg: "#FCF1E2", ink: "#171512", sub: "#7A7064", line: "#D9C9B2", brand: "#FE5300", claude: "#D97757", codex: "#108573", user: "#171512", bad: "#D92D20"};
export const FONT = '"Noto Sans TC Variable", sans-serif';
export const FPS = 30;
// 每段秒數（合計 55 秒，07 是結尾）與旁白開始的延遲
export const DUR: Record<string, number> = {"01": 5.2, "02": 7.5, "03": 9.2, "04": 9.7, "05": 8.4, "06": 8, "07": 7};
export const LEAD = 0.4;
// 畫面上會出現的字，先載入字型避免閃動
const extra = "我是專門把麻煩事做成小工具追蹤下一個可能就是你需要的可重複使用工作流程帶安裝輸入流程示意第輪提案互相檢查改好了停結束討論字太小按鈕不明顯今天要澆水龜背芋每三天一次完成聊視窗我的植物超級無敵點這裡你幫把變好看說需求做圖設計送回來打開桌面版切到分頁裝讓叫得用登入另外申請金鑰請串接直跟它就好樣張可以嗎同意整組上線才正式下個專案套用分工挑毛病先存成再教新已套用超級：，。？！、0123456789";
const handle = delayRender("載入中文字型");
const text = extra + JSON.stringify(script) + JSON.stringify(cover);
Promise.all([500, 700, 900].map((w) => document.fonts.load(`${w} 40px "Noto Sans TC Variable"`, text))).then(() => continueRender(handle));
