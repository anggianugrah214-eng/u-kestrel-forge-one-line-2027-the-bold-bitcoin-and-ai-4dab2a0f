// One Line, 2027: The Bold Bitcoin and AI Call.
// A tiny Node program (standard library only) that writes one bold,
// checkable prediction about Bitcoin and AI in 2027 to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 144 characters. It names Bitcoin, AI and 2027,
// commits to a checkable price and a checkable on-chain event, and
// carries no hedge: a reader in December 2027 can call it right or wrong.
const ENTRY =
  "By December 2027, Bitcoin closes above $250,000 — the month AI agents first settle more on-chain value in a day than all human traders combined.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space, on a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 180;

const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(`entry is ${length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// The brief: the line must land squarely on Bitcoin, AI and 2027.
for (const anchor of ["Bitcoin", "AI", "2027"]) {
  if (!ENTRY.includes(anchor)) {
    throw new Error(`entry does not name ${anchor}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
