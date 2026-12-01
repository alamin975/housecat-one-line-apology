// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes one single-sentence, unapologetic housecat apology to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I am sorry your keyboard is now a latte, but the cup was sitting in my sunbeam, I warned you with my tail, and you chose the emails over me.";

// writeEntry: writes the entry sentence to /output/entry.txt as UTF-8 text.
function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, { encoding: "utf8" });
}

writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
