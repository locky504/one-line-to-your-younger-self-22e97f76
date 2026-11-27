// One Line to Your Younger Self — make.fun bounty
// u-boothlord-one-line-to-your-younger-self-22e97f76
//
// The entry: one sentence an older self would send back, if a single
// line were all they got. No explanation, no context, no second
// sentence — just the warning, learned the expensive way.
//
// The line: don't rush into a marriage to escape being alone. The
// sting is the arithmetic — loneliness is cheaper than a divorce —
// and the comfort is the last clause: you can afford to wait.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Don't marry the first person who makes you feel less alone \u2014 loneliness is cheaper than a divorce, and you can afford to wait.";

const MAX_LENGTH = 200;
const OUTPUT_PATH = "/output/entry.txt";

// The gate: 1 to 200 characters of UTF-8 text, not only whitespace.
const chars = [...ENTRY];
if (chars.length === 0 || chars.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be 1-${MAX_LENGTH} characters, got ${chars.length}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not start or end with whitespace");
}
// One line, one sentence: no line breaks, no second sentence hiding
// behind another full stop.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}
const sentences = ENTRY.split(/[.!?]+/).filter((part) => part.trim() !== "");
if (sentences.length !== 1) {
  throw new Error(`Entry must be one sentence, got ${sentences.length}`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Round-trip check: what the judge reads must be exactly what we print.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error(`Round-trip mismatch: file holds ${JSON.stringify(written)}`);
}

console.log(ENTRY);
console.log(`(${chars.length} characters, written to ${OUTPUT_PATH})`);
