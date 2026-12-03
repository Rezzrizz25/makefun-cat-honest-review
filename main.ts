import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One Line Only: Your Cat's Honest Review of You
// Entry: a star-rating review written by the cat, judging its human.
// Rejected in-session (generic / no twist): the late-food + warm-laptop line,
// the closed-door knock-and-leave line, the "sits on MY couch" line, and the
// 3am-zoomies-curfew list. The pick below wins on the twist: the human IS the
// heating pad, and the complaint is that it keeps leaving for work.
const ENTRY =
  "Three stars: excellent heating pad, but the heating pad keeps leaving for work every morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1-120
// characters, not only white space, single line. Each rule names its failure.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 120)
    throw new Error(`entry must be 1-120 chars, got ${text.length}`);
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("entry must be a single line");
}

validate(ENTRY);

// Write with NO trailing newline, then read back and compare byte-for-byte.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== text) throw new Error("read-back mismatch");
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
