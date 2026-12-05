import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma, it's a talent show where folks post prize money first: cash for the best gadget or game, builders and their robot helpers make them, enter, and judges hold up score cards for all to see. Best get paid. The robots practice all night, but your shortbread still gets a ten.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to entry.txt`);
console.log(`entry is ${Buffer.byteLength(entry, "utf8")} bytes in UTF-8`);
