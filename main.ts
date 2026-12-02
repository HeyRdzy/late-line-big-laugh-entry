// Late Line, Big Laugh — make.fun bounty entry.
// Writes one line to /output/entry.txt: the funniest excuse for being late to work.
// No dependencies, no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — I was clocked in at 8:00 sharp. I walked in at 9:02.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
