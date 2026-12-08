// One Line, Anyone: Advice for a Fresh Start
// Writes a single sentence of advice for someone starting over
// to /output/entry.txt (UTF-8, one line, at most 120 characters).
//
// The line gives one concrete thing to do tonight (shoes by the door,
// tomorrow's first small step written on a card) instead of a slogan:
// a person beginning again can act on it before breakfast, and the
// small kept promise is what restarts them.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Put your shoes by the door tonight, and write tomorrow's first small step on a card you will see at breakfast.";

// The gate allows 1-120 characters; refuse to write anything longer
// rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`Advice line is ${LINE.length} characters, must be 1-120.`);
}
if (LINE.trim() !== LINE || /\n/.test(LINE)) {
  throw new Error("Advice line must be a single line with no extra whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
