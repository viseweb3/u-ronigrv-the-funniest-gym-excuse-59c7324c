// The Funniest Gym Excuse
// Entry for make.fun bounty u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// The task: one line, at most 200 characters, the funniest excuse for
// skipping the gym today. The excuse gives the muscles legal standing
// — they filed a restraining order after last time — and then admits
// the real reason with a straight face: the couch and the skipper
// have unfinished business. The joke works because it escalates a
// sore body into a court order, then undercuts it with pure laziness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I can't go to the gym today — my muscles filed a restraining order after last time, and frankly, the couch and I have unfinished business.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
