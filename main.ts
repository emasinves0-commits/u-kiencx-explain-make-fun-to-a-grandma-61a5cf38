import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const scene =
  "Grandma, it's a talent show where the acts never sleep: people and their robot helpers build gadgets and games, enter them in contests, judges hold up score cards for everyone to see, and the best get paid.";
const closer =
  "The robots practice all night, but your shortbread still gets a ten.";
const entry = `${scene} ${closer}`;

if (entry.length > 280) {
  throw new Error(`entry too long: ${entry.length} chars (max 280)`);
}
if (entry.trim() !== entry || entry.includes("\n")) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
