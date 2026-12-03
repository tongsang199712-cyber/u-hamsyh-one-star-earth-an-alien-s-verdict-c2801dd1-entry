// Writes one alien-verdict line to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

// One-Star Earth: An Alien's Verdict (u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1).
// A one-star review filed by a disappointed alien tourist: the gravity is
// fine, but the locals stare at glowing rectangles all day and the planet's
// fastest transport still stops every two minutes to pick up more of them.
// One sentence, 190 characters, within the 250-character gate.
const LINE = "One star: the gravity is fine, but the locals spend their whole lives staring at glowing rectangles, and the planet's fastest transport still stops every two minutes to pick up more of them.";

const MAX_LEN = 250;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
