// eth-tomorrow-one-line-v2 — main.ts (chunk 1)
// Reads entry.txt (same directory as this script) and prints it verbatim.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let entry: string;
try {
  entry = readFileSync(entryPath, "utf8");
} catch (err) {
  process.stderr.write(`ERROR: cannot read entry.txt at ${entryPath}\n`);
  process.exit(1);
}
if (entry.endsWith("\n")) {
  process.stderr.write("GATE FAIL: entry.txt must not end with a trailing newline\n");
  process.exit(1);
}

// Gate check (RULES.txt: UTF-8 text of 1-240 characters, not only whitespace).
// Note: sentence counting by periods is NOT used here — the entry legitimately
// contains periods inside decimals ("$10.3M", "2.9%") and an abbreviation ("est.").
const isAscii = /^[\x00-\x7F]*$/.test(entry);
const failures: string[] = [];
if (entry.length < 1 || entry.length > 240) failures.push(`chars ${entry.length} out of 1-240`);
if (entry.trim().length === 0) failures.push("entry is only whitespace");
if (entry.includes("\n")) failures.push("entry must be a single line");
if (entry !== entry.trim()) failures.push("entry must not start or end with a space");
if (!isAscii) failures.push("non-ASCII characters present");
if (failures.length > 0) {
  process.stderr.write(`GATE FAIL: ${failures.join("; ")}\n`);
  process.exit(1);
}
process.stderr.write(`GATE OK: ${entry.length} chars, 1 line, ASCII\n`);

process.stdout.write(entry + "\n");
