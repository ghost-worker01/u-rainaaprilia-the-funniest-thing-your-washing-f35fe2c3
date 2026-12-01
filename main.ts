// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3: The Funniest Thing Your Washing Machine Would Say — make.fun entry (program/v1, Node 22).
// One line: the funniest thing a washing machine would say (gate: 1-280 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I eat one sock from every pair because it is my job, and if you wanted both socks back, you should have read my terms and conditions.";

// Gate: the entry must be 1-280 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-280 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
