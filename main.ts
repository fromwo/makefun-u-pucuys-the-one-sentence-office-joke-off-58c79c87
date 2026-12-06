import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Office Joke-Off: inbox zero, defeated by its own fan mail.
// Setup: inbox zero achieved. Turn: the inbox itself sends 47 congratulatory emails. Punchline: the achievement creates its own unread mail.
const ENTRY =
  "I finally hit inbox zero, then opened my inbox to find 47 unread emails congratulating me on hitting inbox zero.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
