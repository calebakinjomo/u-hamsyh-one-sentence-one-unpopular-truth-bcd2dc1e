// One Sentence, One Unpopular Truth — make.fun entry (program/v1).
// Writes a single brutally honest, slightly unpopular truth to /output/entry.txt.
// The line: a truth people quietly agree with, said plainly enough to repeat.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Most people who say 'I'm just being honest' are just being rude with a disclaimer attached.";

// Fail loudly instead of writing an entry the sealed scorer would reject:
// the gate is 1–200 characters, exactly one sentence, on one line.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(
    `Invalid entry: ${ENTRY.length} chars, must be 1–200 chars on one line.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
