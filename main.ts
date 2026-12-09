// ETH Tomorrow — sharpest price call (make.fun bounty)
// Writes the final locked entry to the output directory and verifies it
// byte-for-byte by reading it back. Stdout alone is NOT enough:
// the grader reads /output/entry.txt, so this file must exist.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH drops to $1,430 by Dec 10 UTC close as 13:30 UTC Core CPI prints 0.3% m/m vs 0.2% consensus, validating the Fed's 4.6% 2027 dot plot, lifting Jan hike odds and breaking $1,448 support. Invalidated on any spot trade at or above $1,536.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  console.error(
    `VERIFICATION FAILED: ${outPath} does not match the locked entry ` +
      `(read ${roundTrip.length} chars, expected ${ENTRY.length})`,
  );
  process.exit(1);
}

console.log(`Wrote ${outPath} (${ENTRY.length} chars, verified byte-for-byte)`);
console.log(ENTRY);
