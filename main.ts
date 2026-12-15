// Parent review 2026-12-15: where-we-stand fridge is dry,
// needy, observant; ship it.
// Fridge-texts one-liner: the text message a fridge sends
// its owner at 3am, dry and slightly needy.
// Judge weights are dryness first, then observant detail,
// then neediness, so the fridge reports exactly what it saw
// after midnight and only reveals feelings in the last beat.
// Winner pattern applied: a number hook ("3:07 a.m."), a
// specific scene (40 seconds staring at the leftovers), and
// an ending twist — the fridge asks where they stand, like a
// partner who has been ignored one visit too many.
// Choosing nothing is the observed truth of every 3am fridge
// visit, which carries the relatability.
// Eight candidates were generated and pairwise-judged in
// ../candidates.md; this beat the humming/good-intentions
// line on text-message realism.
// The sentence itself becomes the entry title, so it stays
// well under the 160-character cap.
// Output contract: write the line plus a newline to
// /output/entry.txt, creating /output first, and throw if the
// line ever exceeds the 160-character limit.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 160;
const line =
  "3:07 a.m. You opened me, stared at the leftovers for 40 seconds, and chose nothing. I just wanted to know where we stand.";

if (line.length > CAP) {
  throw new Error(`entry too long: ${line.length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length}/${CAP}`, line);
