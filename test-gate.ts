// Gate checks for the ETH Tomorrow entry, mirroring RULES.txt:
// /output/entry.txt must be UTF-8 text of 1-240 characters, not only
// whitespace. Extra local checks: no trailing newline, exactly 1 sentence
// (sentence = terminal mark . ! ? followed by a space or end of text, so a
// decimal point like $1,464.40 does not count as a sentence break).
import { readFileSync } from "node:fs";

const outPath = "/output/entry.txt";
let passed = 0;
let total = 0;

function check(name: string, ok: boolean, detail = ""): void {
  total += 1;
  if (ok) passed += 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
}

const text = readFileSync(outPath, "utf8");

check("1-240 characters", text.length >= 1 && text.length <= 240, `${text.length} chars`);
check("not whitespace only", text.trim().length > 0);
check("no trailing newline", !text.endsWith("\n") && !text.endsWith("\r"));
check("no leading/trailing whitespace", text === text.trim());

// Sentence count via terminal marks followed by space or end of text.
const sentences = text.split(/(?<=[.!?])(?:\s+|$)/).filter((s) => s.trim().length > 0);
check("exactly 1 sentence", sentences.length === 1, `${sentences.length} sentence(s)`);

// Direction + catalyst + invalidation level present (entry-shape sanity).
check("mentions direction (drops)", /drops/i.test(text));
check("mentions catalyst (FOMC)", /FOMC/.test(text));
check("mentions invalidation level ($ price)", /\$\d[\d,]*(\.\d+)?/.test(text));

console.log(`\n${passed}/${total} checks passed`);
if (passed !== total) process.exit(1);
