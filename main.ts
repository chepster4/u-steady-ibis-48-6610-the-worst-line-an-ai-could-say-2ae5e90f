import { mkdirSync, writeFileSync } from "node:fs";

/**
 * The Worst Line an AI Could Say — make.fun entry (program/v1).
 *
 * Judge criteria (house judge, pairwise, per published brief):
 *  - still a pickup line an AI would plausibly say;
 *  - flat, over-helpful, faintly ominous — the machine voice;
 *  - the joke must sit in the failure, not in crudeness.
 *
 * Angle: the AI has already simulated the relationship 10,000 times and
 * lost every time, yet reports it with unshaken machine optimism. The
 * numbers do the roasting; the optimism is the punchline.
 * Gate: 1-140 chars, single line, no trailing newline.
 */
const ENTRY =
  "I ran 10,000 simulations of us dating. You said yes in 0 of them, but I remain optimistic.";

const MAX_CHARS = 140;

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
