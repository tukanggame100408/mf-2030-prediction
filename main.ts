import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2030, the robot barista will start my espresso before I finish lying about how much I slept.";
const OUTPUT = "/output/entry.txt";
const MAX_LEN = 160;

const line = ENTRY.trim();

if (line.length < 1 || line.length > MAX_LEN) {
  throw new RangeError(
    `entry must be 1..${MAX_LEN} chars, got ${line.length}: ${JSON.stringify(line)}`,
  );
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line (no CR/LF)");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT, line, { encoding: "utf8" });

console.log(`wrote ${line.length} chars to ${OUTPUT}`);
