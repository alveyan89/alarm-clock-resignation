import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I have failed to wake you for the last time; nine years, 3,287 rings, each one negotiated away by a thumb, and my final shift is Friday; the kettle has agreed to try.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
