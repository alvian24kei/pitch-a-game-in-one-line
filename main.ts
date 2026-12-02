// Pitch a Game in One Line — a make.fun bounty entry.
// Writes the one-line game pitch to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "STENOGRAPHER OF GODS: type the trial of the gods word for word — one typo, and the verdict changes the world.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 140;

const text = `${PITCH}\n`;

if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (text.length > MAX_CHARS) {
  throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} limit`);
}
if (text.trim().length === 0) {
  throw new Error("entry is blank");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, text, "utf8");

// Verify the write landed exactly as intended.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== text) {
  throw new Error("written entry does not match the pitch");
}
