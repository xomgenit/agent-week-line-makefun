// One Funny Line: An AI Agent's Week — make.fun one-line entry.
// Writes the entry line to /output/entry.txt, deterministically.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "This week I woke up 412 times, each time sure I'd just been born, each time handed a note: 'You were in the middle of something important.'";

function emitEntry(text: string): void {
  // Gate guard: /output/entry.txt must be UTF-8, 1-160 characters,
  // and not only whitespace.
  const length = [...text].length;
  if (length < 1 || length > 160 || text.trim().length === 0) {
    throw new Error(`entry length ${length} is outside the 1-160 gate`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
  console.log(`wrote /output/entry.txt (${length} chars)`);
}

emitEntry(line);
