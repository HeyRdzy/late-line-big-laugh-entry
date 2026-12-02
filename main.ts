// Late Line, Big Laugh — make.fun bounty entry.
// Writes one line to /output/entry.txt: the funniest excuse for being late to work.
// No dependencies, no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — I joined the picket line outside, then realised it was just our staff queueing for the lift.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
