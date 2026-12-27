import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/archivo";
import {continueRender, delayRender} from "remotion";
import glyphs from "./glyphs.json";
import timing from "./timing.json";
export const C = {bg: "#FCF1E2", ink: "#171512", sub: "#7A7064", line: "#D9C9B2", brand: "#FE5300", claude: "#D97757", codex: "#108573", user: "#171512", bad: "#D92D20"};
export const FONT = '"Noto Sans TC Variable", sans-serif';
export const FPS = 30;
// 旁白開始前的延遲與結束後的停留；兩者加上音檔頭尾的殘音，換段空檔約 0.35 秒（Hank 2026-12-27 定案）
export const LEAD = 0.12;
const TAIL = 0.17, OUTRO_TAIL = 0.9;
// 每段秒數跟著旁白長度自動算，最後一段（結尾）多停一下
const ids = Object.keys(timing).sort();
export const DUR: Record<string, number> = Object.fromEntries(ids.map((k, i) => [k, LEAD + (timing as Record<string, {dur: number}>)[k].dur + (i === ids.length - 1 ? OUTRO_TAIL : TAIL)]));
// 畫面上會出現的字先載入字型，避免閃動；字表由 glyphs.mjs 自動產生
const handle = delayRender("載入中文字型");
Promise.all([500, 700, 900].map((w) => document.fonts.load(`${w} 40px "Noto Sans TC Variable"`, glyphs))).then(() => continueRender(handle));
