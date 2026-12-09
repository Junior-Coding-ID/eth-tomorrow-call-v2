import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

const EXPECTED_SHA =
  "bacdd3fc58d689240e53b0f8a55d0726133a4d3d58dfcb08308bfb0d8021c4c0";
const EXPECTED_LEN = 238;

function sha(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function runOnce(dir: string): string {
  execSync("npx tsx main.ts", {
    cwd: import.meta.dirname,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: "inherit",
  });
  const outPath = `${dir}/entry.txt`;
  if (!existsSync(outPath)) {
    console.error(`missing output: ${outPath}`);
    process.exit(1);
  }
  return readFileSync(outPath, "utf8");
}

const a = runOnce("/tmp/eth-v3-rw1");
const b = runOnce("/tmp/eth-v3-rw2");

const failures: string[] = [];
if (a !== b) failures.push("run outputs differ");
if (a.length !== EXPECTED_LEN) failures.push(`length ${a.length} != ${EXPECTED_LEN}`);
if (sha(a) !== EXPECTED_SHA) failures.push(`sha ${sha(a)} != expected`);
if (/[^\x00-\x7F]/.test(a)) failures.push("non-ASCII characters present");
if (a.endsWith("\n")) failures.push("trailing newline present");

if (failures.length > 0) {
  console.error("GATE FAIL:");
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log("GATE PASS: 2 runs identical, 238 chars, ASCII, no trailing newline, sha matches");
