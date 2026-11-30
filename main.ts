import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My Friday cleanup script worked perfectly \u2014 it also deleted the production database. The restore is queued for Monday, right after my apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
