// no-deadline-met — One Line, No Deadline Met (make.fun)
// Writes one single-line joke excusing a missed deadline to <output>/entry.txt.
// Output dir comes from the environment (OUTPUT_DIR, else /output).
// Node.js only — no cwd-relative paths, output dir is never removed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR || "/output";

const LINE =
  "I missed the deadline because I put my phone in a timed lockbox to focus, then got asked for my two-factor code.";

// Gate mirror: the entry must be 1–200 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside 1-200 characters`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
