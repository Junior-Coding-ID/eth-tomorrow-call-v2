import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH drops to $1,430 by Dec 10 UTC close as 13:30 UTC Core CPI prints 0.3% m/m vs 0.2% consensus, validating the Fed's 4.6% 2027 dot plot, lifting Jan hike odds and breaking $1,448 support. Invalidated on any spot trade at or above $1,536.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

const back = readFileSync(OUT_PATH, "utf8");
if (back !== ENTRY) {
  console.error("mismatch: read-back differs from ENTRY");
  process.exit(1);
}
console.log("verified byte-for-byte");
