import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line excuse an umbrella gave for vanishing in the rain.
// Built in two halves: the opener (the grievances) and the punchline.

const MAX_CHARS = 280;

// Opener: the umbrella lists what was done to it, in its own voice.
const opener =
  "Sorry I vanished: you left me in a taxi, lent me to your cousin 'forever,' then expected me to face that wind with two bent ribs";

// Self-written validator: one English line, within the limit, on topic.
function validate(line: string): void {
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, limit is ${MAX_CHARS}`);
  }
  if (!/\bumbrella\b/i.test(line)) throw new Error("the umbrella must name itself");
  if (!/vanish/i.test(line)) throw new Error("the excuse must cover vanishing");
  if (/https?:\/\//.test(line)) throw new Error("no links allowed");
}

// Punchline: the umbrella draws its own conclusion about the relationship.
const punch = " — even an umbrella knows when it's just the backup plan.";

const line = opener + punch;
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`wrote ${line.length} chars to ${outDir}/entry.txt`);
