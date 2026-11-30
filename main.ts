// One-Line Language Roast — entry program for
// https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500
//
// The sealed scorer requires /output/entry.txt to hold UTF-8 text of
// 1 to 160 characters, not only whitespace, as a single line roasting
// one programming language. This program writes exactly one such line.
//
// The roast targets Go. Every Go programmer knows the shape of a Go
// file: a little bit of real logic drowned in repeated error checks.
// The joke lands because the language's own idiom — checking err after
// every single call — is the punchline, and the roast never needs a
// second sentence: the apology is the program.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Go: 10% of my code does the job, the other 90% is just `if err != nil` apologizing for it.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // The gate counts characters, so enforce the 1..160 window here too:
  // a line that cannot pass locally must never reach the judge.
  if (ROAST.length < 1 || ROAST.length > 160) {
    throw new Error(`roast is ${ROAST.length} characters, must be 1..160`);
  }
  if (ROAST.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (ROAST.includes("\n") || ROAST.includes("\r")) {
    throw new Error("roast must be a single line");
  }

  // Never delete /output itself (the grader owns it); only create it
  // when missing and write the file inside it.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ROAST, "utf8");

  // Deterministic by construction: the same constant is written on
  // every run, so two runs must produce byte-identical output.
  console.log(`wrote ${ROAST.length} characters to ${OUT_FILE}`);
}

main();
