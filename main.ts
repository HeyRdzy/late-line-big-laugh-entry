// Late Line, Big Laugh — make.fun bounty entry.
// Writes one line to /output/entry.txt: the funniest excuse for being late to work.
// No dependencies, no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my smartwatch congratulated me on 10,000 steps, all of them pacing the hallway looking for my shoes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
