// 檢查用：node shots.mjs 輸出資料夾 秒數...
import {bundle} from "@remotion/bundler"; import {selectComposition, renderStill, openBrowser} from "@remotion/renderer"; import path from "path";
const [dir, ...ts] = process.argv.slice(2); const browserExecutable = process.env.REMOTION_BROWSER || null;
const serveUrl = await bundle({entryPoint: path.resolve("src/index.ts")});
const b = await openBrowser("chrome", {browserExecutable});
const composition = await selectComposition({serveUrl, id: "film", puppeteerInstance: b});
await Promise.all([0,1,2].map(async k => { for (let i=k;i<ts.length;i+=3) await renderStill({serveUrl, composition, puppeteerInstance: b, frame: Math.round(+ts[i]*30), scale: 0.5, imageFormat: "jpeg", output: `${dir}/${String(i).padStart(2,"0")}.jpg`}); }));
await b.close({silent: true}); process.exit(0);
