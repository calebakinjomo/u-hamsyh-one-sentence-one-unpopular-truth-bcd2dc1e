// One Sentence, One Unpopular Truth — make.fun entry (program/v1).
// Writes a single brutally honest, slightly unpopular truth to /output/entry.txt.
// The line: a truth people quietly agree with, said plainly enough to repeat.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Most people who say 'I'm just being honest' are just being rude with a disclaimer attached.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
