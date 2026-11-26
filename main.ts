// One-Star Review of Something Essential — make.fun entry.
//
// Writes a single deadpan one-star review of an everyday essential to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), with no trailing
// newline. Standard library only; Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. The sun rises at 5 a.m. every day like it owns the place. No off switch, no dimmer, no customer service.";

// Fail fast unless the review clears the sealed scorer's gate: between
// 1 and 160 characters, all on one line, and carrying real content.
// Spreading the string counts astral characters as a single code point
// each, matching how the gate measures length.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1) {
    throw new Error("entry must not be empty");
  }
  if (length > 160) {
    throw new Error(`entry is ${length} characters, over the 160 limit`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must fit on one line");
  }
  if (text.trim() === "") {
    throw new Error("entry must contain more than whitespace");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
