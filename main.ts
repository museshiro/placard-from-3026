import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Placard from 3026: a museum wall card explaining an ordinary 2026
// household object — the toilet roll — to future archaeologists.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. This placard is one sentence, 217 characters.
const placard =
  "The cardboard core, left on its spring-loaded spindle by whoever drew the final perforated sheet, was considered the property of the next household member to notice it, who alone was obligated to install a fresh roll.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist in the grading sandbox; ignore.
}

try {
  writeFileSync(OUTPUT_PATH, placard, "utf8");
} catch (error) {
  console.error(`Failed to write ${OUTPUT_PATH}:`, error);
  process.exit(1);
}
