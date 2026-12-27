import {AbsoluteFill, Img} from "remotion";
import cover from "./cover.json";
import {C, FONT} from "./theme";
import {Brand, Pill, img} from "./ui";

/** Reels 首圖。IG 主頁只顯示中間 3:4（y=240～1680），重點都放在 y=290～1620。每支影片只改 cover.json */
const DESK = 1562; // 黑色桌面的上緣，蓋住插圖底部的裁切線
// 字級依寬度自動縮放，英數字以 0.62 個中文字寬計
const size = (s: string, max: number) => Math.min(max, Math.floor(940 / [...s].reduce((n, c) => n + (c.charCodeAt(0) < 128 ? 0.62 : 1), 0)));
export const Cover = () => (
  <AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: FONT}}>
    <div style={{position: "absolute", top: 292, left: 78}}><Brand size={60} /></div>
    {cover.badge && <div style={{position: "absolute", top: 284, right: 70}}><Pill color={C.ink} size={46}>{cover.badge}</Pill></div>}
    <div style={{position: "absolute", top: 368, left: 70, fontWeight: 900, lineHeight: 1.14, whiteSpace: "nowrap"}}>
      <div style={{fontSize: size(cover.title[0], 180)}}>{cover.title[0]}</div>
      <div style={{fontSize: size(cover.title[1], 232), marginTop: -14}}>{cover.title[1]}</div>
      <div style={{height: 18, background: C.brand, margin: "2px 8px 0"}} />
    </div>
    <Img src={img(cover.image)} style={{position: "absolute", left: 50, top: 868, width: 980, height: 735, objectFit: "contain", objectPosition: "bottom"}} />
    {cover.sticker && <div style={{position: "absolute", left: cover.sticker.x, top: cover.sticker.y, transform: "translate(-50%,-56%)", fontSize: cover.sticker.size, fontWeight: 900, lineHeight: 1}}>{cover.sticker.text}</div>}
    <div style={{position: "absolute", top: DESK, bottom: 0, width: "100%", background: C.ink}} />
    <div style={{position: "absolute", top: DESK - 52, left: 40, right: 40, display: "flex", justifyContent: "space-between", padding: "0 50px"}}>
      {(cover.labels as {text: string; color: string}[]).map((l) => <Pill key={l.text} color={l.color} size={60}>{l.text}</Pill>)}
    </div>
  </AbsoluteFill>
);
