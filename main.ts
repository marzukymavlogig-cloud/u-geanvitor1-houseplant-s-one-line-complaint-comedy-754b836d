// Houseplant's One-Line Complaint — make.fun entry
// One short funny line: the text a houseplant sends after a week
// unwatered. Gate: UTF-8 text, 1-160 characters, not only white space,
// written to /output/entry.txt. Node 22, no dependencies.
//
// Drafts considered (>=15; voice noted, then why each lost):
//  1. "Day seven without water. I've started introducing myself to
//     guests as the potpourri." (brittle dignity; clever, but the
//     laugh needs a beat to decode "potpourri" = dried plant matter)
//  2. "I'm a peace lily, not a peace treaty — seven days dry and I'm
//     ready to declare war." (menace + name pun; pun does all the
//     work, neglect itself adds nothing)
//  3. "Seven days unwatered, and I've named each brown leaf after a
//     promise you made." (quiet guilt; lovely, more ache than laugh)
//  4. "Day seven unwatered: my droop has a droop, so water me or
//     start pricing tasteful urns." (sarcasm; two jokes competing)
//  5. "Seven days dry, and I'm shedding leaves like they're resigning
//     individually." (visual; "individually" is the only punch)
//  6. "No water for seven days, so I've downgraded you from 'owner'
//     to 'local drought'." (sarcasm; label joke, no plant detail)
//  7. "It's been a week. My leaves now identify as autumn, and I'd
//     like a word about your character." (dignity; second clause sags)
//  8. "Congrats: after a week unwatered, I'm a fern with a tragic
//     backstory and excellent posture." (posture is funny, setup long)
//  9. "A week without water and my monstera leaves are holding a
//     press conference about neglect." (press-conference gag is stock)
// 10. "Please water me before I achieve my final form: expensive
//     salad garnish." (final-form meme; garnish could be any food)
// 11. "Seven days, no water. I've begun photosynthesizing your
//     excuses; they're bitter and low-calorie." (two-step, calorie tag
//     lands soft)
// 12. "It's been a week. The spider plant next door has adopted my
//     last green leaf out of pity." (sweet-sad; pity kills the laugh)
// 13. "Water me. I've spent a week becoming the 'before' photo in a
//     plant-care pamphlet." (relatable; pamphlet image is static)
// 14. "A week dry, and my roots are filing a missing-person report
//     for you." (roots filing paperwork: cute, low menace)
// 15. "Please hurry — I've started telling the succulents you're
//     dead, and they're thriving on it." (dark; succulents thriving
//     is a second joke that upstages the complaint)
// 16. "Day 7 without water: I'm one dramatic faint from becoming a
//     very judgmental twig." (judgmental twig is good; faint is vague)
// 17. "Hi, it's your fern. I've been rationing dew from my own tears,
//     but budget cuts..." (trails off; no punchline, just pathos)
// 18. CHOSEN below. Fern (thirsty by nature) vs cactus (thrives on
//     neglect) makes the will's beneficiary the joke: a week dry has
//     pushed a moisture-loving plant to estate planning, and its last
//     act is spite toward the one housemate who needed nothing.
//     "It's your fern" reads like a real text from an unknown number,
//     "sunny spot" is the specific plant-world asset being bequeathed,
//     and "mostly out of spite" is the tight final tag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It's your fern. Day seven without water, so I've written my will: " +
  "the cactus gets my sunny spot, mostly out of spite.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Validate against the gate before writing: fail loudly rather than
// emit an entry the scorer would refuse.
if (ENTRY.trim().length === 0) throw new Error("entry is blank");
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be one line");
}
// Structural checks beyond the gate: the brief needs the week of
// neglect, a distinct plant voice, and a specific plant detail. If a
// future edit drops the fern/cactus contrast or the spite tag, fail
// loudly instead of writing a line that passes the gate but loses
// the joke.
for (const required of ["fern", "Day seven without water", "will", "cactus", "sunny spot", "spite"]) {
  if (!ENTRY.includes(required)) throw new Error(`entry lost required beat: ${required}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`(${ENTRY.length} chars -> ${outPath})`);
