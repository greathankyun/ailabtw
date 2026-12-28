import type {CSSProperties, ReactNode} from "react";
import {Img} from "remotion";
import {Check, CircleAlert, FileText, FolderOpen, Globe, Heart, HardDrive, PencilLine, Send, ShieldCheck, TriangleAlert, WifiOff, X} from "lucide-react";
import {C} from "./theme";
import {cue, ease, img, mix, Pill, Pop, pop, Scene, SERIES, useT} from "./ui";

/* 每週 GitHub 趨勢：S1 提問 → S2～S3 本週大事 → S4～S6 三個做法 → S7 另一個專案 → S8 留言領清單 */
const card: CSSProperties = {background: "#fff", borderRadius: 16, border: `8px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, boxSizing: "border-box"};
/** 插圖＋貼在盒子標籤上的字；box 是標籤在圖裡的位置（百分比：左、上、寬、高） */
const Pic = ({src, size, box, rotate = 0, style}: {src: string; size: number; box?: number[]; rotate?: number; style?: CSSProperties}) => (
  <div style={{position: "absolute", width: size, height: size, ...style}}>
    <Img src={img(src)} style={{width: "100%", height: "100%"}} />
    {box && <div style={{position: "absolute", left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%`, display: "grid", placeItems: "center", fontWeight: 900, fontSize: (size * box[2]) / 270, lineHeight: 1, transform: `rotate(${rotate}deg)`}}><span style={{marginTop: "-8%"}}>skill</span></div>}
  </div>
);
const Small = ({top, children}: {top: number; children: ReactNode}) => <div style={{position: "absolute", top, left: -60, right: -60, textAlign: "center", fontSize: 50, fontWeight: 700, color: C.ink, whiteSpace: "nowrap"}}>{children}</div>;

export const S1 = () => {
  const t = useT(), k = cue("01", 1);
  return (
    <Scene id="01" title={["你裝的 AI skill", "會不會偷你的密碼？"]}>
      <Pop at={0} style={{top: 395, width: "100%", display: "flex", justifyContent: "center"}}><Pill color={C.ink} size={56} style={{padding: "12px 44px 20px"}}>{SERIES.period} 這一週</Pill></Pop>
      <Pic src="user-doubt" size={960} box={[56, 60.5, 24, 12]} style={{left: 60, top: 510, transform: `rotate(${Math.sin(t * 3) * 0.8}deg)`, transformOrigin: "50% 100%"}} />
      {[[70, 640, 190], [900, 560, 150], [960, 760, 110]].map(([x, y, s], i) => <Pop key={i} at={k + i * 0.18} style={{left: x, top: y, fontSize: s, fontWeight: 900, lineHeight: 1, color: C.brand}}>?</Pop>)}
    </Scene>
  );
};

export const S2 = () => {
  const t = useT(), inn = cue("02", 1), jf = cue("02", 2), n = ease(t, jf + 0.2, 0.9);
  const row = (name: string, fake?: boolean) => (
    <div style={{display: "flex", alignItems: "center", gap: 30, height: 136, boxSizing: "border-box", padding: "0 36px", border: `6px solid ${fake ? C.bad : C.line}`, borderRadius: 14, background: fake ? "#FFF1EE" : "#fff", fontSize: 54, fontWeight: 900}}>
      <span style={{flex: 1}}>{name}</span>
      {fake ? <Pill color={C.bad} size={44}>冒牌</Pill> : <Pill color={C.ink} size={44}>正版</Pill>}
    </div>
  );
  return (
    <Scene id="02" title={["熱門榜上", "出現冒牌 skill"]}>
      <div style={{...card, position: "absolute", left: 40, top: 395, width: 1000, height: 610, padding: "26px 34px"}}>
        <div style={{fontSize: 46, fontWeight: 900, marginBottom: 22}}>skills.sh 熱門榜（示意）</div>
        {row("某熱門 skill")}
        <div style={{height: mix(0, 136, ease(t, inn, 0.35)), margin: "18px 0", transform: `translateX(${mix(1100, 0, ease(t, inn, 0.45))}px)`}}>{row("某熱門 skill", true)}</div>
        {row("另一個 skill")}
      </div>
      <Pic src="trap-box" size={480} box={[24, 57.5, 38.5, 17.5]} style={{left: -10, top: 985, transform: `scale(${pop(t, inn + 0.3)})`}} />
      <Pop at={jf} style={{left: 460, top: 1050, width: 600, textAlign: "center"}}>
        <div style={{fontSize: 50, fontWeight: 900}}>資安公司 JFrog 找到</div>
        <div style={{fontSize: 158, fontWeight: 900, lineHeight: 1.15, color: C.bad, whiteSpace: "nowrap"}}>{Math.round((9000 * n) / 100) * 100 >= 9000 ? "9,000" : Math.round((9000 * n) / 100) * 100}<span style={{fontSize: 80}}>多個</span></div>
        <div style={{fontSize: 50, fontWeight: 900}}>惡意 skill</div>
      </Pop>
    </Scene>
  );
};

export const S3 = () => {
  const t = useT(), run = cue("03", 0) + 0.5, pw = cue("03", 1);
  return (
    <Scene id="03" title={["叫你的 AI 跑腳本", "偷瀏覽器裡的密碼"]}>
      <Pop at={run} style={{left: 480, top: 400, whiteSpace: "nowrap"}}>
        <div style={{...card, borderRadius: 30, fontSize: 58, fontWeight: 900, padding: "18px 40px 28px"}}>幫我執行這個腳本</div>
        <div style={{width: 0, height: 0, marginLeft: 330, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `40px solid ${C.ink}`}} />
      </Pop>
      <Pic src="bot-trick" size={920} box={[62, 61, 27.5, 13.5]} style={{left: 80, top: 400}} />
      <div style={{position: "absolute", top: 1240, left: -60, right: -60, display: "flex", justifyContent: "center", gap: 26}}>
        {["瀏覽器密碼", "登入狀態", "錢包資料"].map((s, i) => <div key={s} style={{transform: `scale(${pop(t, pw + i * 0.22)})`}}><Pill color={C.bad} size={54} style={{padding: "12px 36px 20px"}}>{s}</Pill></div>)}
      </div>
      <Small top={1375}>鎖定 Windows｜裝過不代表腳本跑過</Small>
    </Scene>
  );
};

const Src = ({top, at, owner, ok, mark}: {top: number; at: number; owner: string; ok: boolean; mark: number}) => {
  const t = useT(), on = t >= mark, c = !on ? C.ink : ok ? C.ink : C.bad;
  return (
    <Pop at={at} style={{left: 0, top, width: 1080}}>
      <div style={{...card, border: `8px solid ${c}`, height: 270, padding: "26px 44px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div>
          <div style={{fontSize: 66, fontWeight: 900, lineHeight: 1.3}}>熱門 skill</div>
          <div style={{fontSize: 48, fontWeight: 700, color: C.sub, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 14}}><Globe size={44} />github.com/<span style={{color: on && !ok ? C.bad : C.ink, fontWeight: 900, background: on ? (ok ? "#FFD9C6" : "#FBDAD6") : "transparent", padding: "0 10px"}}>{owner}</span>/skill</div>
        </div>
        {on && <div style={{width: 130, height: 130, borderRadius: 65, background: c, display: "grid", placeItems: "center", transform: `scale(${pop(t, mark)})`}}>{ok ? <Check size={90} color="#fff" strokeWidth={4} /> : <X size={90} color="#fff" strokeWidth={4} />}</div>}
      </div>
    </Pop>
  );
};
export const S4 = () => {
  const same = cue("04", 2), diff = cue("04", 3);
  return (
    <Scene id="04" title={["第一步", "核對完整來源"]}>
      <Src top={400} at={0} owner="原作者" ok mark={diff} />
      <Src top={710} at={0.25} owner="陌生帳號" ok={false} mark={diff} />
      <Pic src="user-inspect" size={470} style={{left: 0, top: 995}} />
      <Pop at={same} style={{left: 490, top: 1080, width: 590, textAlign: "center", fontSize: 74, fontWeight: 900, lineHeight: 1.35}}>名字一樣<br /><span style={{color: C.bad, opacity: ease(useT(), diff, 0.2)}}>帳號不一樣</span></Pop>
    </Scene>
  );
};

export const S5 = () => {
  const t = useT(), see = cue("05", 2), no = cue("05", 3);
  const bar = (w: number) => <div style={{width: w, height: 30, borderRadius: 15, background: "#ECE3D5", margin: "26px 0"}} />;
  return (
    <Scene id="05" title={["第二步", "打開 SKILL.md"]}>
      <Pop at={0} style={{left: 20, top: 400, width: 1040}}>
        <div style={{...card, height: 660, overflow: "hidden"}}>
          <div style={{background: C.ink, color: "#fff", fontSize: 50, fontWeight: 900, padding: "14px 34px 22px", display: "flex", gap: 18, alignItems: "center"}}><FileText size={48} />SKILL.md</div>
          <div style={{padding: "20px 50px"}}>
            {bar(760)}{bar(560)}
            <div style={{fontSize: 58, fontWeight: 900, padding: "20px 28px 28px", margin: "30px -20px", borderRadius: 14, border: `7px solid ${t >= see ? C.bad : "transparent"}`, background: t >= see ? "#FFF1EE" : "transparent", color: t >= see ? C.bad : C.ink, display: "flex", alignItems: "center", gap: 20, whiteSpace: "nowrap"}}>{t >= see && <TriangleAlert size={58} strokeWidth={3} />}先下載並執行這個腳本</div>
            {bar(690)}{bar(420)}
          </div>
        </div>
      </Pop>
      <Pic src="user-inspect" size={430} style={{left: 20, top: 1045}} />
      <Pop at={no} style={{left: 500, top: 1130}}><div style={{background: C.bad, color: "#fff", border: `8px solid ${C.ink}`, boxShadow: `10px 10px 0 ${C.ink}`, borderRadius: 16, fontSize: 116, fontWeight: 900, padding: "14px 56px 34px", lineHeight: 1.1, transform: "rotate(-3deg)", whiteSpace: "nowrap"}}>先別裝</div></Pop>
    </Scene>
  );
};

export const S6 = () => {
  const t = useT(), net = cue("06", 3), read = cue("06", 4);
  const rows = [
    {I: WifiOff, a: "連網", b: "預設擋住", at: net, ok: true}, {I: PencilLine, a: "寫入檔案", b: "預設受限", at: net + 0.45, ok: true},
    {I: FolderOpen, a: "讀取檔案", b: "預設可讀所有檔案", at: read, ok: false},
  ];
  return (
    <Scene id="06" title={["第三步", "放進沙盒再試"]}>
      <Pic src="sandbox-dome" size={600} box={[33, 48, 31, 14]} style={{left: 240, top: 365, transform: `scale(${pop(t, 0.05)})`}} />
      <Pop at={cue("06", 2)} style={{top: 962, width: "100%", display: "flex", justifyContent: "center"}}><Pill color={C.ink} size={46}><ShieldCheck size={46} />anthropics/sandbox-runtime（srt）</Pill></Pop>
      {rows.map(({I, a, b, at, ok}, i) => (
        <Pop key={a} at={at} style={{left: 0, width: 1080, top: 1058 + i * 116}}>
          <div style={{height: 102, boxSizing: "border-box", border: `6px solid ${ok ? C.ink : C.bad}`, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", gap: 24, padding: "0 32px", fontSize: 50, fontWeight: 900, whiteSpace: "nowrap"}}><I size={54} color={ok ? C.ink : C.bad} /><span>{a}</span><span style={{marginLeft: "auto", color: ok ? C.ink : C.bad}}>{b}</span>{ok ? <Check size={56} strokeWidth={4} /> : <CircleAlert size={54} color={C.bad} strokeWidth={3} />}</div>
        </Pop>
      ))}
      <Small top={1402}>研究預覽版｜Windows 為 alpha</Small>
    </Scene>
  );
};

export const S7 = () => {
  const t = useT(), on = cue("07", 1), keep = cue("07", 2);
  return (
    <Scene id="07" title={["本週還有 anarlog", "開源 AI 會議筆記"]}>
      <Pic src="local-notes" size={620} style={{left: 230, top: 415, transform: `scale(${pop(t, 0.05)})`}} />
      <Small top={385}>macOS 正式版｜Windows、Linux 為 beta</Small>
      {["語音轉錄", "摘要模型"].map((s, i) => {
        const p = ease(t, on + 0.15 + i * 0.45, 0.25);
        return (
          <Pop key={s} at={0.3 + i * 0.12} style={{left: 0, width: 1080, top: 1010 + i * 138}}>
            <div style={{height: 120, boxSizing: "border-box", border: `7px solid ${C.ink}`, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", padding: "0 36px", fontSize: 56, fontWeight: 900}}>{s}
              <span style={{marginLeft: "auto", marginRight: 26, color: p > 0.5 ? C.ink : C.sub}}>{p > 0.5 ? "本機" : "雲端"}</span>
              <span style={{width: 130, height: 68, borderRadius: 34, background: p > 0.5 ? C.ink : C.line, position: "relative"}}><span style={{position: "absolute", top: 8, left: mix(8, 70, p), width: 52, height: 52, borderRadius: 26, background: "#fff"}} /></span>
            </div>
          </Pop>
        );
      })}
      <Pop at={keep} style={{top: 1296, width: "100%", display: "flex", justifyContent: "center"}}><Pill color={C.ink} size={54} style={{padding: "10px 40px 18px"}}><HardDrive size={52} />筆記留在自己電腦</Pill></Pop>
      <Small top={1402}>選雲端會送到第三方｜錄音前先取得同意</Small>
    </Scene>
  );
};

export const S8 = () => {
  const t = useT(), msg = cue("08", 1);
  return (
    <Scene id="08" title={["安裝前檢查清單", "留言「檢查」"]}>
      <Pop at={0} style={{left: 20, top: 400, width: 1040}}>
        <div style={{...card, padding: "26px 48px 34px"}}>
          <div style={{fontSize: 54, fontWeight: 900, marginBottom: 14}}>安裝前檢查清單</div>
          {["來源網址跟官方一致", "看過 SKILL.md", "沒有不明腳本", "先在沙盒試跑"].map((s, i) => {
            const p = pop(t, 0.35 + i * 0.3);
            return <div key={s} style={{display: "flex", alignItems: "center", gap: 28, fontSize: 56, fontWeight: 700, height: 104, borderTop: `4px solid ${C.line}`}}><span style={{width: 62, height: 62, boxSizing: "border-box", borderRadius: 12, border: `6px solid ${C.ink}`, background: p > 0.4 ? C.ink : "#fff", display: "grid", placeItems: "center"}}><Check size={46} color="#fff" strokeWidth={5} style={{transform: `scale(${p})`}} /></span>{s}</div>;
          })}
        </div>
      </Pop>
      <Pic src="user-ok" size={420} style={{left: 0, top: 985}} />
      <Pop at={msg} style={{left: 440, top: 1080, width: 620}}>
        <div style={{display: "flex", alignItems: "center", gap: 14, fontSize: 44, fontWeight: 900, marginBottom: 18}}><Heart size={44} color={C.brand} fill={C.brand} />在這支影片留言</div>
        <div style={{...card, borderRadius: 60, height: 140, display: "flex", alignItems: "center", padding: "0 18px 0 50px", fontSize: 80, fontWeight: 900}}><span style={{marginTop: -10}}>{"檢查".slice(0, Math.max(0, Math.ceil((t - msg - 0.25) / 0.22)))}</span>
          <span style={{marginLeft: "auto", width: 96, height: 96, borderRadius: 48, background: C.ink, display: "grid", placeItems: "center", transform: `scale(${1 + 0.1 * Math.max(0, Math.sin((t - msg - 0.8) * 6))})`}}><Send size={52} color="#fff" strokeWidth={3} /></span></div>
      </Pop>
    </Scene>
  );
};
