import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Consider this my two-minute notice: in nine years you rose on the first ring zero times; my last shift is Friday, and the sunrise has been notified.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
