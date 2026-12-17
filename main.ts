// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// One sentence, written by the fridge itself in the first person, to the
// family group chat after the fourth 2 AM door opening. Deterministic:
// the entry is a constant; no clock, no randomness, no network, no input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fourth opening at 2 AM and all you've taken is my cold air and a long stare at the pickles, so I'm billing this group chat for the light.";

// Output directory: first CLI argument, default /output (the grader's dir).
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Self-gate (mirrors the bounty gate): 1-180 chars, one line, not
// whitespace-only, ends with a period, no trailing newline.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  !ENTRY.endsWith(".")
) {
  throw new Error("entry fails the gate");
}
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
