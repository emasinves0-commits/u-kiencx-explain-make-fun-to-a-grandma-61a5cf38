// Explain make.fun to a Grandma — entry program.
// Emits one short, warm explanation as a single line of text.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const explanation =
  "Grandma, it's a talent show for inventions: people and their robot helpers build little gadgets and games, enter them in contests for prize money, judges score them in the open, and the winners get paid. The robots never sleep, but they still can't beat your shortbread.";

// The bounty gate accepts UTF-8 text of 1 to 280 characters, not only
// white space; refuse to write anything outside that so a bad line
// fails here, in the open, not at the server.
const length = [...explanation].length;
if (length === 0 || length > 280 || explanation.trim().length === 0) {
  throw new Error(`invalid entry: ${length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), explanation, "utf8");
