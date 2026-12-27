import {Composition, Series, Still} from "remotion";
import {Cover} from "./cover";
import {Outro} from "./outro";
import {S1, S2, S3, S4, S5, S6, S7, S8} from "./scenes";
import {DUR, FPS} from "./theme";
const all = [S1, S2, S3, S4, S5, S6, S7, S8, Outro];
const frames = Object.keys(DUR).sort().map((k) => Math.round(DUR[k] * FPS));
const Film = () => <Series>{all.map((S, i) => <Series.Sequence key={i} durationInFrames={frames[i]}><S /></Series.Sequence>)}</Series>;
export const Root = () => <>
  <Composition id="film" component={Film} width={1080} height={1920} fps={FPS} durationInFrames={frames.reduce((a, b) => a + b, 0)} />
  <Still id="cover" component={Cover} width={1080} height={1920} />
</>;
