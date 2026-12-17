// SPDX-License-Identifier: MIT
// JSON Cleanup Sprint: writes the entry program to /output/entry.txt.
// The entry is a plain Node.js program: one pass with a Map to keep the
// first record per id, then a numeric sort. Nothing quadratic, no noise.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `const fs = require("node:fs");

// Read all of stdin: one JSON array of records.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass: keep the first record seen for each id, fields untouched;
// later duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort by ascending numeric id. Comparing with < and > (not a.id - b.id)
// keeps negatives and large safe integers exact. An empty input array
// simply yields an empty output array.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Write exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(sorted));
`;

try {
  writeFileSync("/output/entry.txt", entry);
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry);
}
