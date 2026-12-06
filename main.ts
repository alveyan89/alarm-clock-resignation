import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I cannot work for the man you are at midnight and the man you are at six; one of them is a liar; effective Friday, the sun inherits you both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
