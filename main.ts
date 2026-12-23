// The alarm clock confesses: it hit snooze on itself twice, the boss
// heard it beeping on speaker, and HR drew its own conclusion.
// Writes the one-line excuse to entry.txt in the output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I hit snooze on myself twice, woke at 9:12 to your boss on speaker asking if 'the beeping thing' was okay, and now HR lists me as your emergency contact.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
