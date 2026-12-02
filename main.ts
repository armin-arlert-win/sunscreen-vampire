// Sell Sunscreen to a Vampire — entry program (Node 22, no network).
// Writes the one-line sales pitch to /output/entry.txt exactly as written:
// a vampire whose therapist blames his father for his daylight phobia —
// when the real diagnosis is third-degree burns. SPF 100 is the cure:
// cheaper than therapy, and it works the same day.
//
// The competition gate requires 1–199 characters of non-whitespace UTF-8
// text, so the program asserts that bound before writing. The pitch is
// 160 characters (162 bytes — the em dash is multi-byte), safely inside
// the gate, and is written with no trailing newline so the file holds
// exactly the line above and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My therapist says my daylight phobia is really about my father — no, it's third-degree burns. SPF 100: cheaper than therapy, vampire, and it works the same day.";

if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1–199 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
