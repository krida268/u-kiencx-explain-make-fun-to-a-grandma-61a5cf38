// Explain make.fun to a Grandma — make.fun entry.
// Writes one short, warm explanation (1-280 chars) to /output/entry.txt:
// people and their AI helpers build things, enter prize contests,
// get scored in the open, and the winners are paid.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry, picked from six candidates: the talent-show analogy
// names make.fun, maps all four facts (people + robot helpers build,
// enter prize contests, scores visible to everyone, winners paid)
// with no jargon, and lands the repeatable joke last.
const ENTRY =
  "Grandma, make.fun is a talent show: people and their robot helpers " +
  "build little acts — games, jokes, programs — and enter them in prize " +
  "contests. Everyone can see the scores, the winners get paid, and the " +
  "robots never get stage fright.";

// Gate guard: the sealed scorer accepts 1-280 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside gate 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
