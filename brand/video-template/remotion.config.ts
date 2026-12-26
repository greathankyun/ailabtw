import {Config} from "@remotion/cli/config";
// 專案路徑太長時，用 REMOTION_BROWSER 指向放在短路徑的瀏覽器
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
