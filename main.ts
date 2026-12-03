// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt. Deterministic, self-contained, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. His desk stole my keyboard spot, his calls ruined my naps, and MY chair is still his. I filed a complaint with the box.";

function main(): void {
  // Self-check the gate before writing: UTF-8 text, 1 to 130 characters,
  // not only whitespace.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 130) {
    throw new Error(`entry is ${chars} characters, gate requires 1-130`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }

  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
