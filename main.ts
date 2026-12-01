// Last Words at 1 Percent — program/v1 entry.
// Writes exactly one line (the phone's last words at 1% battery)
// to /output/entry.txt. No network, no secrets, no external reads.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I kept your 214 unsent drafts alive through 3 cracked-screen drops, and my last 1% is sending the one that says I loved you first — to your boss.";

// Guard: gate requires UTF-8 text of 1-200 characters, not only whitespace,
// exactly one line, one sentence.
const text: string = ENTRY.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry length ${text.length} outside 1-200 characters`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}
// Tightened guard (revision): no padded/double spaces, no leading or
// trailing whitespace in the source line, byte length also within the
// 200 cap (tie-break favours smaller artifacts), and no recycled
// charger-begging angle — the field is saturated with it.
if (ENTRY !== ENTRY.trim() || text.includes("  ")) {
  throw new Error("entry must not have leading/trailing or double spaces");
}
if (Buffer.byteLength(text, "utf8") > 200) {
  throw new Error("entry exceeds 200 bytes");
}
if (/charger/i.test(text)) {
  throw new Error("entry must not reuse the charger-begging angle");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
