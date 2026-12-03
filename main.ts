// One Sentence, One Unpopular Truth (make.fun): one sentence stating an
// unpopular truth, at most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Nobody is actually busy — everyone is just ranking you below the thing they opened their phone to avoid doing.";

// Write the line verbatim so every run is byte-identical.
// The truth was available immediately; it was never busy either.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
