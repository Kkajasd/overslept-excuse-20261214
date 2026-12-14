import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (110 chars, gate 1-120): dream-heist excuse with a specific
// role — the getaway driver — so staying asleep reads as loyalty, not laziness.
const entry: string =
  "I was awake at seven, but my dream was mid-heist and leaving would have made me the getaway driver who bailed.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
