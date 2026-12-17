import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2030, the robot barista will start my espresso before I finish lying about how much I slept.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });

console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
