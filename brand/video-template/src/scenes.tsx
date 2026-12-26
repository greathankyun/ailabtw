import type {CSSProperties, ReactNode} from "react";
import {Img} from "remotion";
import {AppWindow, ArrowDown, ArrowLeft, ArrowLeftRight, ArrowRight, Check, FolderOpen, KeyRound, MessageCircle, Plug, Rocket, SquareTerminal} from "lucide-react";
import {C} from "./theme";
import {Bot, cue, ease, img, mix, Pill, Pop, pop, Scene, useT} from "./ui";

const card: CSSProperties = {background: "#fff", borderRadius: 16, boxShadow: `10px 10px 0 ${C.ink}`};

/* 1 開場：醜 App → 兩邊搬圖 */
const Chat = ({color, x, name}: {color: string; x: number; name: string}) => (
  <div style={{...card, position: "absolute", left: x, top: 400, width: 400, height: 430, border: `8px solid ${color}`, overflow: "hidden"}}>
    <div style={{background: color, color: "#fff", fontSize: 36, fontWeight: 900, padding: "10px 24px 14px", display: "flex", gap: 12, alignItems: "center"}}><MessageCircle size={36} strokeWidth={3} />{name}</div>
    {[230, 170].map((w, i) => <div key={i} style={{width: w, height: 34, borderRadius: 17, background: "#ECEBE6", margin: "24px 24px 0"}} />)}
  </div>
);
export const S1 = () => {
  const t = useT(), k = cue("01", 1), out = ease(t, k - 0.15, 0.4), shake = t < k ? Math.sin(t * 22) * 1.2 * ease(t, 0.5, 0.3) : 0;
  const m = t - k - 0.2, p = m < 0 ? 0 : (1 - Math.cos((m / 0.8) * Math.PI)) / 2;
  return (
    <Scene id="01" title={["AI 做的 App 很醜？", "還在兩邊搬圖？"]}>
      <div style={{...card, position: "absolute", left: 290, top: 400, width: 500, height: 1060, border: `10px solid ${C.ink}`, borderRadius: 60, overflow: "hidden", background: "#FFF200", opacity: 1 - out, transform: `translateX(${-900 * out}px) rotate(${shake}deg)`, fontWeight: 900}}>
        <div style={{background: "#FF00C8", color: "#00FF3C", fontSize: 62, padding: "26px 14px", textAlign: "center"}}>超級植物！！</div>
        <Img src={img("plant")} style={{width: 420, height: 170, margin: "24px 0 0 60px", filter: "saturate(3) contrast(1.6)"}} />
        <div style={{fontSize: 24, color: "#FF9D00", margin: "14px 20px", lineHeight: 1.2}}>今天要澆水 今天要澆水 今天要澆水 今天要澆水</div>
        {["點這裡", "點這裡", "不點這裡"].map((s, i) => <div key={i} style={{background: ["#00A2FF", "#FF2A00", "#7A00FF"][i], color: ["#FF2A00", "#00FFE1", "#FFF200"][i], fontSize: 54 - i * 10, width: 260 + i * 70, margin: `${18 - i * 4}px 0 0 ${150 - i * 60}px`, padding: "14px 20px", border: "6px dashed #000", transform: `rotate(${[4, -3, 2][i]}deg)`}}>{s}</div>)}
        <div style={{fontSize: 80, color: "#00C4FF", marginTop: 24, whiteSpace: "nowrap"}}>我的植物我的植物</div>
      </div>
      <div style={{opacity: out}}>
        <Chat color={C.claude} x={80} name="Claude" /><Chat color={C.codex} x={600} name="ChatGPT" />
        <ArrowLeftRight size={96} strokeWidth={3} color={C.bad} style={{position: "absolute", left: 492, top: 470}} />
        <Img src={img("user-tired")} style={{position: "absolute", left: 220, top: 860, width: 640, height: 640, transform: `translateX(${mix(-40, 40, p)}px)`}} />
        <Img src={img("plant")} style={{position: "absolute", left: mix(170, 690, p), top: 610 - Math.sin(p * Math.PI) * 60, width: 220, height: 220, borderRadius: 28, border: "10px solid #fff", boxShadow: "0 14px 30px rgba(0,0,0,.25)", transform: `rotate(${mix(-6, 6, p)}deg)`}} />
      </div>
    </Scene>
  );
};

/* 2 分工 */
export const S2 = () => {
  const a = cue("02", 1), b = cue("02", 2), c = cue("02", 3);
  return (
    <Scene id="02" title={["你只跟 Claude 說", "它去找 Codex"]}>
      <Pop at={0.15} style={{left: 80, top: 400}}><Bot src="user-ok" name="你" color={C.user} /></Pop>
      <Pop at={0.4} style={{left: 680, top: 400}}><Bot src="claude-bot" name="Claude" color={C.claude} /></Pop>
      <Pop at={a} style={{left: 390, top: 440, width: 300, textAlign: "center"}}>
        <div style={{...card, border: `6px solid ${C.user}`, borderRadius: 30, fontSize: 40, fontWeight: 900, padding: "14px 10px 20px", lineHeight: 1.3}}>幫我把 App<br />變好看</div>
        <ArrowRight size={110} strokeWidth={2.6} color={C.user} />
      </Pop>
      <Pop at={b} style={{left: 300, top: 850, width: 600, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 24}}>
        <span style={{fontSize: 44, fontWeight: 900, color: C.claude}}>做圖、看設計</span><ArrowDown size={110} strokeWidth={2.6} color={C.claude} />
      </Pop>
      <Pop at={c} style={{left: 680, top: 980}}><Bot src="codex-bot" name="Codex" color={C.codex} /></Pop>
      <Pop at={c + 0.9} style={{left: 500, top: 1080}}><ArrowLeft size={130} strokeWidth={2.6} color={C.codex} /></Pop>
      <Pop at={c + 1.2} style={{left: 90, top: 980, width: 380, textAlign: "center"}}>
        <Img src={img("plant")} style={{width: 320, height: 320, borderRadius: 16, border: `8px solid ${C.ink}`, boxSizing: "border-box"}} />
        <div style={{marginTop: 6}}><Pill color={C.codex}><Check size={40} strokeWidth={4} />圖送回來</Pill></div>
      </Pop>
    </Scene>
  );
};

/* 3 準備 */
const steps = [
  {I: AppWindow, a: "打開 Claude 桌面版", b: "切到 Code 分頁", c: C.claude},
  {I: SquareTerminal, a: "裝好 Codex CLI", b: "請 Claude 帶你安裝", c: C.codex},
  {I: KeyRound, a: "用 ChatGPT 登入", b: "不用另外申請 API 金鑰", c: C.codex},
  {I: Plug, a: "請 Claude 幫你串接", b: "輸入：幫我串接 Codex CLI", c: C.claude},
];
export const S3 = () => {
  const t = useT();
  return (
    <Scene id="03" title={["裝好工具並登入", "再請 Claude 串接"]}>
      {steps.map(({I, a, b, c}, i) => {
        const at = i ? cue("03", i) : 0.2, next = i < 3 ? cue("03", i + 1) : 99, on = t >= at && t < next, done = t >= next, p = pop(t, at);
        return (
          <div key={i} style={{...card, position: "absolute", left: 80, top: 395 + i * 275, width: 920, height: 240, boxSizing: "border-box", border: `8px solid ${on ? c : C.ink}`, display: "flex", alignItems: "center", gap: 36, padding: "0 40px", opacity: mix(0.28, 1, Math.min(1, p)), transform: `scale(${on ? mix(0.96, 1.02, p) : 0.98})`}}>
            <div style={{width: 150, height: 150, borderRadius: 36, background: c, display: "grid", placeItems: "center", flexShrink: 0}}><I size={92} color="#fff" strokeWidth={2.2} /></div>
            <div style={{flex: 1}}><div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.3, whiteSpace: "nowrap"}}>{a}</div><div style={{fontSize: 38, fontWeight: 700, color: C.sub}}>{b}</div></div>
            <div style={{width: 76, height: 76, borderRadius: 38, background: done ? C.user : "#ECEBE6", color: C.sub, fontSize: 42, fontWeight: 900, display: "grid", placeItems: "center"}}>{done ? <Check size={52} color="#fff" strokeWidth={4} /> : i + 1}</div>
          </div>
        );
      })}
    </Scene>
  );
};

/* 4 互相挑錯 */
const Circle = ({p, style}: {p: number; style: CSSProperties}) => <div style={{position: "absolute", border: `9px solid ${C.bad}`, borderRadius: "50%", opacity: p, transform: `rotate(-3deg) scale(${mix(1.4, 1, p)})`, ...style}} />;
const Side = ({x, bot, name, color, critic, criticColor, note, at, noteAt, fixAt, dim, children}: {x: number; bot: string; name: string; color: string; critic: string; criticColor: string; note: string; at: number; noteAt: number; fixAt: number; dim: number; children: ReactNode}) => {
  const t = useT(), fixed = t >= fixAt;
  return (
    <Pop at={at} style={{left: x, top: 385, width: 430, display: "flex", flexDirection: "column", alignItems: "center", filter: `opacity(${1 - 0.65 * dim})`}}>
      <Img src={img(bot)} style={{width: 240, height: 240}} />
      <div style={{background: color, color: "#fff", fontWeight: 900, fontSize: 40, padding: "4px 30px 8px", borderRadius: 40, margin: "4px 0 18px"}}>{name} 提案</div>
      <div style={{position: "relative", width: 430, height: 640, boxSizing: "content-box", margin: "0 -8px", background: "#fff", borderRadius: 18, border: `7px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`}}>{children}</div>
      <div style={{marginTop: -38, zIndex: 2, height: 84, transform: `scale(${pop(t, fixed ? fixAt : noteAt)})`}}>
        <div style={{background: fixed ? C.user : "#fff", border: `6px solid ${fixed ? C.user : C.bad}`, fontWeight: 900, fontSize: 43, padding: "8px 18px 13px", borderRadius: 12, whiteSpace: "nowrap", color: fixed ? "#fff" : C.bad, display: "flex", alignItems: "center", gap: 10}}>
          {fixed ? <><Check size={40} strokeWidth={4} />改好了</> : <span><span style={{color: criticColor}}>{critic}：</span>{note}</span>}
        </div>
      </div>
    </Pop>
  );
};
export const S4 = () => {
  const t = useT(), n1 = cue("04", 2) + 0.25, n2 = n1 + 1.0, fx = cue("04", 3) + 0.2, end = cue("04", 4) + 0.5, f = ease(t, fx, 0.5);
  const r2 = t >= fx;
  const round = (on: boolean): CSSProperties => ({background: on ? C.user : C.bg, color: on ? "#fff" : C.sub, border: `4px solid ${on ? C.user : C.line}`, padding: "4px 28px 8px", borderRadius: 40});
  return (
    <Scene id="04" title={["各自提案，互相挑錯", "最多討論兩輪"]}>
      <Side x={80} bot="claude-bot" name="Claude" color={C.claude} critic="Codex" criticColor={C.codex} note="字太小" at={0.1} noteAt={n1} fixAt={fx} dim={ease(t, n2 - 0.15, 0.25) * (1 - ease(t, fx - 0.35, 0.25))}>
        <Img src={img("plant")} style={{width: "100%", height: 330, objectFit: "cover", borderRadius: "10px 10px 0 0"}} />
        <div style={{textAlign: "center", position: "absolute", top: mix(364, 346, f), width: "100%", fontSize: mix(17, 34, f), fontWeight: f > 0.5 ? 900 : 500, lineHeight: 1.6, whiteSpace: "nowrap"}}>今天要澆水<br />龜背芋，每三天一次</div>
        <Circle p={ease(t, n1, 0.3) * (1 - f)} style={{left: 82, top: 345, width: 250, height: 104}} />
        <div style={{position: "absolute", left: 36, right: 36, bottom: 62, height: 84, borderRadius: 42, background: C.claude, color: "#fff", fontSize: 38, fontWeight: 900, display: "grid", placeItems: "center"}}>完成澆水</div>
      </Side>
      <Side x={570} bot="codex-bot" name="Codex" color={C.codex} critic="Claude" criticColor={C.claude} note="按鈕不明顯" at={0.45} noteAt={n2} fixAt={fx + 0.3} dim={ease(t, n1 - 0.1, 0.25) * (1 - ease(t, n2 - 0.15, 0.25))}>
        <div style={{padding: "28px 30px 0", fontSize: 46, fontWeight: 900, lineHeight: 1.25}}>今天要澆水<div style={{fontSize: 30, fontWeight: 700, color: C.codex, marginTop: 6}}>龜背芋，每三天一次</div></div>
        <Img src={img("plant")} style={{position: "absolute", left: 30, top: 165, width: 354, height: 270, objectFit: "cover", borderRadius: 12}} />
        <div style={{position: "absolute", left: 60, right: 60, bottom: 76, height: 72, borderRadius: 36, background: "#F4F4F2", color: "#C4C5C3", fontSize: 32, fontWeight: 500, display: "grid", placeItems: "center"}}>完成澆水</div>
        <div style={{position: "absolute", left: 36, right: 36, bottom: 70, height: 84, borderRadius: 42, background: C.codex, color: "#fff", fontSize: 38, fontWeight: 900, display: "grid", placeItems: "center", opacity: ease(t, fx + 0.3)}}>完成澆水</div>
        <Circle p={ease(t, n2, 0.3) * (1 - ease(t, fx + 0.3))} style={{left: 28, bottom: 52, width: 340, height: 104}} />
      </Side>
      <Pop at={cue("04", 1)} style={{top: 440, left: 440, width: 200, display: "flex", flexDirection: "column", alignItems: "center", fontSize: 36, fontWeight: 900, color: "#555"}}>互相檢查<ArrowLeftRight size={110} strokeWidth={2.4} /></Pop>
      <Pop at={n1} style={{top: 1440, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 900}}>
        <span style={round(!r2)}>第 1 輪</span><span style={{width: 50, height: 6, borderRadius: 3, background: C.line}} /><span style={round(r2)}>第 2 輪</span>
        {t >= end && <span style={{color: C.bad, transform: `scale(${pop(t, end)})`}}>討論結束</span>}
      </Pop>
    </Scene>
  );
};

/* 5 你同意才做 */
export const S5 = () => {
  const t = useT(), ok = cue("05", 1), g = ease(t, cue("05", 2), 0.6), ask = cue("05", 3), go = cue("05", 4) + 0.6;
  const phase = t < ok ? 0 : t < ask ? 1 : t < go ? 2 : 3;
  const s = mix(740, 360, g);
  return (
    <Scene id="05" title={["先看樣張再決定", "你同意才上線"]}>
      {["plant", "cactus", "flower", "seedling"].map((n, i) => (
        <Img key={n} src={img(n)} style={{position: "absolute", width: i ? 360 : s, height: i ? 360 : s, left: 170 + (i % 2) * 380, top: 395 + (i > 1 ? 380 : 0), borderRadius: 16, border: `8px solid ${C.ink}`, boxSizing: "border-box", boxShadow: `10px 10px 0 ${C.ink}`, opacity: i ? pop(t, cue("05", 2) + 0.35 + i * 0.15) : 1, transform: `scale(${i ? mix(0.6, 1, pop(t, cue("05", 2) + 0.35 + i * 0.15)) : 1})`}} />
      ))}
      {g < 0.5 && <div style={{position: "absolute", left: 200, top: 425}}><Pill color={C.codex}>樣張</Pill></div>}
      {phase % 2 === 1 && <Pop key={phase} at={phase === 1 ? ok : go} style={{left: 90, top: 1165}}><Img src={img("user-ok")} style={{width: 360, height: 360}} /></Pop>}
      {phase % 2 === 0 && <Img src={img("claude-bot")} style={{position: "absolute", left: 90, top: 1165, width: 360, height: 360}} />}
      <div style={{position: "absolute", left: 470, top: 1230, width: 530, textAlign: "center"}}>
        <div style={{fontSize: 48, fontWeight: 900, marginBottom: 20}}>{phase < 2 ? "這張可以嗎？" : "可以上線嗎？"}</div>
        <div key={phase} style={{transform: `scale(${phase % 2 ? mix(0.8, 1, pop(t, phase === 1 ? ok : go, 9)) : 1 + 0.05 * Math.max(0, Math.sin(t * 6))})`}}>
          <Pill size={48} color={phase % 2 ? C.user : C.brand} style={{padding: "14px 40px 20px", border: `6px solid ${C.ink}`, color: phase % 2 ? "#fff" : C.ink}}>
            {phase === 1 ? <><Check size={50} strokeWidth={4} />同意，做整組</> : phase === 3 ? <><Rocket size={48} strokeWidth={2.6} />同意，上線</> : "等你同意"}
          </Pill>
        </div>
      </div>
    </Scene>
  );
};

/* 6 存成 skill */
export const S6 = () => {
  const t = useT(), save = cue("06", 1), nxt = cue("06", 2), use = cue("06", 3), up = ease(t, nxt - 0.1, 0.6);
  const size = mix(680, 460, up), left = 540 - size / 2, top = mix(740, 400, up);
  return (
    <Scene id="06" title={["把做法存成 skill", "下次直接套用"]}>
      <div style={{position: "absolute", left, top, width: size, height: size}}>
        <Img src={img("skill-box")} style={{width: "100%", height: "100%"}} />
        <div style={{position: "absolute", left: "29%", width: "40%", top: "62%", height: "17%", display: "grid", placeItems: "center", fontSize: size * 0.125, fontWeight: 900, color: C.user, transform: `scale(${pop(t, save + 0.5)})`}}><span style={{marginTop: -size * 0.03}}>skill</span></div>
      </div>
      <Pop at={save + 0.7} style={{left: 0, width: "100%", top: mix(1385, 850, up), textAlign: "center", fontSize: 46, fontWeight: 900}}>可重複使用的工作流程</Pop>
      {["分工", "互相挑毛病", "你同意才做"].map((s, i) => {
        const a = pop(t, 0.15 + i * 0.2), d = ease(t, save - 0.1 + i * 0.18, 0.45);
        return <div key={s} style={{position: "absolute", left: [80, 330, 680][i], top: 440, width: [220, 320, 320][i], textAlign: "center", opacity: Math.min(1, a) * (1 - ease(d, 0.75, 0.25)), transform: `translate(${(540 - [190, 490, 840][i]) * d}px, ${440 * d}px) scale(${a * mix(1, 0.4, d)})`}}><Pill size={44} color={[C.claude, C.codex, C.user][i]} style={{padding: "14px 30px 20px"}}>{s}</Pill></div>;
      })}
      {[0, 1, 2].map((i) => {
        const on = t >= use + i * 0.3;
        return (
          <Pop key={i} at={nxt + 0.3 + i * 0.15} style={{left: 80 + i * 315, top: 1000, width: 290}}>
            <div style={{...card, boxSizing: "border-box", height: 400, border: `8px solid ${on ? C.user : C.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18}}>
              <FolderOpen size={120} strokeWidth={1.8} color={on ? C.user : C.sub} /><div style={{fontSize: 42, fontWeight: 900}}>新專案 {i + 1}</div>
              <div style={{height: 70}}>{on && <div style={{transform: `scale(${pop(t, use + i * 0.3)})`}}><Pill size={36} color={C.user}><Check size={36} strokeWidth={4} />已套用</Pill></div>}</div>
            </div>
          </Pop>
        );
      })}
    </Scene>
  );
};
