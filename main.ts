// ETH Tomorrow — sharpest price call.
// Reads the entry text from entry.txt next to this file, validates the
// competition gate (1-240 characters, not whitespace only), and writes it
// byte-for-byte to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const outDir = "/output";
const outPath = join(outDir, "entry.txt");

const text = readFileSync(entryPath, "utf8");

// Gate: 1 to 240 characters, not only whitespace.
if (text.length < 1 || text.length > 240) {
  console.error(`entry must be 1-240 characters, got ${text.length}`);
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

// Write byte-for-byte: no added newline, no trimming.
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");

// Round-trip check: what was written must match the source exactly.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  console.error("round-trip mismatch: /output/entry.txt differs from entry.txt");
  process.exit(1);
}
console.log(`wrote ${text.length} characters to ${outPath}`);
