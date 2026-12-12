// The Funniest One-Line Excuse for Being Late.
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Deterministic: no imports beyond the Node standard library, no network,
// no randomness, no clock. The excuse is a fixed string.
import { mkdirSync, writeFileSync } from "node:fs";

// Dry, specific, surprising: letting the dead go first.
const excuse =
  "I stopped to let a funeral procession pass and it felt rude to overtake the dead, so I let them go first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
