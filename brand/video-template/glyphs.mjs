// 收集 src 裡會出現的所有字，讓字型先載入（取代手動維護的字表）
import fs from "fs";
const all = fs.readdirSync("src").filter((f) => f !== "glyphs.json").map((f) => fs.readFileSync("src/" + f, "utf8")).join("");
fs.writeFileSync("src/glyphs.json", JSON.stringify([...new Set(all)].filter((c) => c.charCodeAt(0) > 31).sort().join("")) + "\n");
