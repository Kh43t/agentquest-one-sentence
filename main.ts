// One Sentence to Grow AgentQuest — entry program.
//
// Writes a single growth sentence (1-240 chars) to /output/entry.txt.
// The sentence is deterministic: the same text on every run, no network,
// no environment, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// Winner of a 5-candidate skeptical-judge review against the published
// brief (concrete idea, buildable step, causal mechanism, works with
// AgentQuest profiles/badges/check-ins, clear on one reading):
// a goal-gradient progress bar. The visible near-miss pulls users back
// for tomorrow's check-in, and every filled bar mints a badge.
const SENTENCE =
  "Put a progress bar on every AgentQuest profile counting daily check-ins toward the next badge, minting it the moment the bar fills, so the near-miss pulls users back tomorrow and every finished bar mints a badge.";

mkdirSync("/output", { recursive: true });

// Gate guard: the sealed scorer only accepts 1-240 characters of UTF-8
// text, not only white space. Fail loudly instead of writing an invalid file.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || SENTENCE.trim().length === 0) {
  throw new Error(`entry sentence must be 1-240 characters, got ${SENTENCE.length}`);
}
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
