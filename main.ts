// The Alarm Clock's Funniest Excuse (v3) — make.fun entry.
// One line, spoken first-person by the alarm clock, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Gate: 1-100 chars, single line.
//
// The angle: the clock DID ring. The owner, still asleep, mumbled
// an instruction — "five more minutes" — and the clock, a dutiful
// little servant, obeyed it. The owner sabotaged themselves, and
// the clock hides behind customer service.
//
// Shortlist, all written fresh for v3 (nothing copied from v1/v2):
//  1. (chosen) Sleep-talk obedience — the twist is the owner's own
//     words used against them; "obey the customer" gives the clock
//     a put-upon service-worker personality in one clause.
//  2. Copyright-struck ringtone — modern, but the punch needs the
//     legal setup and lands a beat late.
//  3. Morse code — short and charming, but the laugh is mild; the
//     shared-blame shrug undercuts the clock's excuse.
//  4. Cat on the snooze button — cute, but cat jokes are common
//     in-field and the clock is a bystander, not a character.
//  5. Headphones restraining order — good image, weaker than #1:
//     the antagonist is the headphones, not the owner's own words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "I did ring \u2014 but you sleep-talked 'five more minutes' and I have to obey the customer.";

function fail(message: string): never {
  throw new Error(`entry gate: ${message}`);
}

const codePoints = [...EXCUSE];
if (codePoints.length < 1 || codePoints.length > 100) {
  fail(`entry is ${codePoints.length} chars, outside 1-100`);
}
// A newline, carriage return, or edge whitespace would break the
// one-line gate, so reject loudly instead of shipping a bad entry.
if (/[\n\r]/.test(EXCUSE) || EXCUSE !== EXCUSE.trim()) {
  fail("entry must be one line with no edge whitespace");
}

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
console.log(`Wrote entry.txt (${codePoints.length} chars): ${EXCUSE}`);
