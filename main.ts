// Sell Ice to a Penguin in One Line
// make.fun bounty u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// The program writes exactly one pitch line to /output/entry.txt.
// The line must be 1-199 characters, a single line, and it must sell
// ice to a penguin.
//
// The pitch, written against the judge's brief (most important first):
//   1. On subject: one line that pitches ice to a penguin.
//   2. Funnier: a real laugh on first read, not a tired pun.
//   3. More convincing: the penguin gets a reason to want the ice.
//   4. More original: no snow, cold or fish jokes.
//   5. Spends its 199 characters well: clean setup, sharp turn.
//
// Angle: the penguin is already standing on free ice, so the sale cannot
// be about cold. It is about scarcity and status instead: this block is
// hand-chipped, numbered and limited, and the emperor penguin next door
// has already put a deposit on the last one. The absurdity (upselling
// ice to a bird standing on ice) is the joke; the deposit is the reason
// to buy now.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "This isn't the free ice you're standing on — it's hand-chipped glacier ice, numbered, limited edition, and the emperor penguin next door already put a deposit on the last block.";

// The gate counts characters: the line must be 1-199 characters and a
// single line with no trailing newline counted in.
if (PITCH.length < 1 || PITCH.length > 199) {
  throw new Error(`pitch is ${PITCH.length} characters, must be 1-199`);
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}
if (PITCH !== PITCH.trim()) {
  throw new Error("pitch must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${PITCH.length} characters to /output/entry.txt`);
