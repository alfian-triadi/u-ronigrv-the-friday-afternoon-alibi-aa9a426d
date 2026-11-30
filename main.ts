import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "My Friday cleanup script worked perfectly \u2014 it also deleted the production database. The restore is queued for Monday, right after my apology.";

const MAX_LENGTH = 160;

if (ENTRY.length === 0) {
  console.error("error: entry is empty");
  process.exit(1);
}
if (ENTRY.length > MAX_LENGTH) {
  console.error(
    `error: entry is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit`
  );
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
} catch (err) {
  console.error(
    `error: failed to write ${OUTPUT_PATH}: ${err instanceof Error ? err.message : String(err)}`
  );
  process.exit(1);
}

// Read back what was written and confirm it matches the entry exactly.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  console.error(`error: ${OUTPUT_PATH} does not match the entry`);
  process.exit(1);
}

console.log(`wrote ${OUTPUT_PATH} (${ENTRY.length} characters, verified)`);
