// Load-Bearing Excuse: The One-Line Contest
// Writes the single excuse line to /output/entry.txt (or a path given as argv[2]).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "That regex was my one-night leap-day workaround; it now sets 212 customers' renewal dates, so fixing Feb 29 moves their billing day and orphans three years of invoices.";

// Gate: UTF-8 text, 1-200 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 200) {
  throw new Error("entry line is outside the 1-200 character gate");
}

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
