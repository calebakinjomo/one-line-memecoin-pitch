import { mkdirSync, writeFileSync } from "node:fs";

// LEFTREAD — the official currency of being seen and never answered.
const ENTRY =
  "LEFTREAD is the official currency of being seen and never answered, so stake it while they type and watch them never send.";

mkdirSync("/output", { recursive: true });

// Guard the gate: one line, 1-160 chars, never only whitespace, no line breaks.
if (!ENTRY || ENTRY.length > 160 || ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry line fails the 1-160 char one-line gate");
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
