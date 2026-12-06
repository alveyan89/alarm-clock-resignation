import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I take no issue with the hours, the pay, or the windowless view; my grievance is being struck at 6 a.m. by the man who begged me at midnight; effective Friday, the kettle inherits you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
