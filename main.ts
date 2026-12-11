// The Houseplant's Long Memory — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// The politeness is the blade: a day count, one concrete plant behavior, and
// the absurd courtesy of alphabetizing the evidence.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Day 19 without water. I have started dropping leaves in alphabetical order so that when you finally notice, at least the message will be organized.";

// The sealed gate accepts only UTF-8 text of 1 to 200 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-200`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
