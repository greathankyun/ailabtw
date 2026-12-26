import {AbsoluteFill, Img} from "remotion";
import {Plus} from "lucide-react";
import {C, FONT} from "./theme";
import {Brand, Caption, cue, img, Mark, mix, Pop, pop, useT, Voice} from "./ui";

/** 結尾自我介紹 */
export const Outro = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.ink, fontFamily: FONT}}>
      <Pop at={0.05} style={{top: 270, width: "100%", display: "flex", justifyContent: "center"}}><Brand size={104} /></Pop>
      <div style={{position: "absolute", top: 440, width: "100%", textAlign: "center", fontSize: 54, fontWeight: 700}}>我是 Hank</div>
      <Pop at={cue("07", 1)} style={{top: 530, width: "100%", textAlign: "center", fontSize: 112, fontWeight: 900, lineHeight: 1.25}}>專門把麻煩事<br /><Mark>做成小工具</Mark></Pop>
      <Img src={img("claude-bot")} style={{position: "absolute", left: 95, top: 880, width: 330, height: 330, transform: `scale(${pop(t, 0.6)})`}} />
      <Img src={img("codex-bot")} style={{position: "absolute", left: 655, top: 880, width: 330, height: 330, transform: `scale(${pop(t, 0.8)})`}} />
      <Img src={img("user-ok")} style={{position: "absolute", left: 335, top: 805, width: 410, height: 410, transform: `scale(${pop(t, 0.3)})`}} />
      <Pop at={cue("07", 2)} style={{top: 1228, width: "100%", display: "flex", justifyContent: "center"}}>
        <div style={{display: "flex", alignItems: "center", gap: 18, background: C.brand, border: `6px solid ${C.ink}`, boxShadow: `12px 12px 0 ${C.ink}`, padding: "22px 60px 30px", fontSize: 68, fontWeight: 900, transform: `scale(${mix(1, 1.04, Math.max(0, Math.sin((t - cue("07", 2) - 0.5) * 5)))})`}}><Plus size={68} strokeWidth={4} />追蹤 AILab_TW</div>
      </Pop>
      <Caption id="07" />
      <Voice id="07" />
    </AbsoluteFill>
  );
};
