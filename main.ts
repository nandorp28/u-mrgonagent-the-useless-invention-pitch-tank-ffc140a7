// The Useless Invention Pitch Tank — entry program.
// Writes one pitch line (1-200 chars, single line, UTF-8) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Investors, I'm asking $30,000 for 10% of the ToastAlarm: it wakes you at 6 a.m. by burning your toast and tripping the alarm, so my neighbours now applaud my breakfast at 6:02 every morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the entry must be exactly one line of 1-200 characters.
// Fail loudly instead of shipping an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry.txt would be invalid: ${chars.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
