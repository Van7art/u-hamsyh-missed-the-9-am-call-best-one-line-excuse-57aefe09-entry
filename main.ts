// Missed the 9 AM Call? Best One-Line Excuse Wins
// Writes the selected one-line excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I heard the 9 AM call from the shower and decided wet and naked was worse than late.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be empty or whitespace only.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Excuse must be a single line.");
  }
  if (line.length < 1 || line.length > 120) {
    throw new Error(`Excuse must be 1-120 characters, got ${line.length}.`);
  }
}

validate(EXCUSE);

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, EXCUSE + "\n", "utf8");
} catch (error) {
  // Local runs may not be able to create /output; the line still prints.
  console.error(`Could not write ${outputPath}: ${(error as Error).message}`);
}

console.log(EXCUSE);
