import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, Easing, Html5Audio, Img, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import timing from "./timing.json";
import series from "./series.json";
import {C, DUR, FONT, FPS, LEAD} from "./theme";

type Line = {text: string; start: number};
const T = timing as Record<string, {dur: number; lines: Line[]}>;
export const SERIES = series;
export const img = (n: string) => staticFile(`images/${n}.png`);
/** 目前段落內的秒數 */
export const useT = () => useCurrentFrame() / FPS;
/** 第 i 句旁白在段落內的開始秒數 */
export const cue = (id: string, i: number) => LEAD + T[id].lines[i].start;
/** 從 at 秒開始，0 彈到 1 */
export const pop = (t: number, at: number, damping = 14) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, mass: 0.7}}));
/** 從 at 秒開始，用 d 秒平滑地由 0 到 1 */
export const ease = (t: number, at: number, d = 0.5) => interpolate(t, [at, at + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic)});
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export const Pop = ({at, style, children}: {at: number; style?: CSSProperties; children: ReactNode}) => {
  const p = pop(useT(), at);
  return <div style={{position: "absolute", ...style, opacity: Math.min(1, p * 1.6), transform: `scale(${mix(0.6, 1, p)})`}}>{children}</div>;
};
export const Pill = ({color, size = 40, style, children}: {color: string; size?: number; style?: CSSProperties; children: ReactNode}) => (
  <span style={{display: "inline-flex", alignItems: "center", gap: 12, background: color, color: "#fff", fontWeight: 900, fontSize: size, padding: "6px 30px 10px", borderRadius: 50, whiteSpace: "nowrap", ...style}}>{children}</span>
);
export const Bot = ({src, name, color, size = 320}: {src: string; name: string; color: string; size?: number}) => (
  <div style={{width: size, display: "flex", flexDirection: "column", alignItems: "center"}}>
    <Img src={img(src)} style={{width: size, height: size}} /><Pill color={color} style={{marginTop: 6}}>{name}</Pill>
  </div>
);

/** 該段旁白；public/voice 裡還沒有音檔時就先靜音，方便只看畫面 */
export const Voice = ({id}: {id: string}) => {
  const file = `voice/${id}.wav`;
  if (!getStaticFiles().some((f) => f.name === file)) return null;
  return <Sequence from={Math.round(LEAD * FPS)} layout="none"><Html5Audio src={staticFile(file)} /></Sequence>;
};

export const Caption = ({id}: {id: string}) => {
  const t = useT(), {lines, dur} = T[id];
  if (t < LEAD - 0.1 || t > LEAD + dur + 0.6) return null;
  let i = 0;
  lines.forEach((l, k) => { if (t >= LEAD + l.start - 0.08) i = k; });
  return (
    <div style={{position: "absolute", top: 1480, left: 60, right: 60, textAlign: "center"}}>
      <span style={{display: "inline-block", background: C.ink, color: "#fff", fontSize: 52, fontWeight: 700, lineHeight: 1.35, padding: "10px 34px 17px", borderRadius: 14, whiteSpace: "nowrap"}}>{lines[i].text}</span>
    </div>
  );
};

/** 品牌列（logo 用原檔，不重畫）。IG 會蓋住最上 250px 和最下 340px，內容放在 y=250～1580 */
export const Brand = ({size = 46}: {size?: number}) => (
  <div style={{display: "flex", alignItems: "center", gap: size * 0.35}}>
    <Img src={staticFile("brand/mark.png")} style={{height: size}} />
    <span style={{fontFamily: '"Archivo Variable", sans-serif', fontWeight: 900, fontSize: size * 0.95, lineHeight: 1}}>AILab_TW</span>
  </div>
);
export const Mark = ({children}: {children: ReactNode}) => <span style={{background: `linear-gradient(transparent 62%, ${C.brand} 62%, ${C.brand} 92%, transparent 92%)`, padding: "0 8px"}}>{children}</span>;

export const Scene = ({id, title, children}: {id: string; title: string[]; children: ReactNode}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: FONT}}>
      <div style={{position: "absolute", top: 255, left: 90}}><Brand /></div>
      <div style={{position: "absolute", top: 250, right: 80}}><Pill color={C.ink} size={34} style={{padding: "4px 24px 8px"}}>{series.name}</Pill></div>
      <div style={{position: "absolute", top: 1424, right: 80, fontSize: 32, fontWeight: 700, color: C.sub}}>流程示意</div>
      <div style={{position: "absolute", top: 325, width: "100%", textAlign: "center", fontWeight: 900, fontSize: 80, lineHeight: 1.28, transform: `translateY(${mix(24, 0, ease(t, 0, 0.35))}px)`}}>
        {title[0]}<br /><Mark>{title[1]}</Mark>
      </div>
      <AbsoluteFill style={{transformOrigin: "540px 380px", transform: "translateY(163px) scale(0.79)", opacity: interpolate(t, [DUR[id] - 0.2, DUR[id]], [1, 0], {extrapolateLeft: "clamp"})}}>{children}</AbsoluteFill>
      <Caption id={id} />
      <Voice id={id} />
    </AbsoluteFill>
  );
};
