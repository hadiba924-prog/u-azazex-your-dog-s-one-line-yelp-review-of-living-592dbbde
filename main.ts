// Your Dog's One-Line Yelp Review of Living With You
// Writes exactly one line (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3 stars: He named the bathroom spider Gerald and forbids me to eat him; Gerald pays no rent, but the man reads aloud nightly and I guard the story from the bath mat, so I renew.";

function codePointLength(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const length = codePointLength(text);
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 code points, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.charCodeAt(0) === 0xfeff) {
    throw new Error("entry must not start with a byte order mark");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

const readBackBytes = readFileSync(outputPath);
const expectedBytes = Buffer.from(LINE, "utf8");
if (!readBackBytes.equals(expectedBytes)) {
  throw new Error("read-back verification failed: entry.txt bytes do not match");
}
if (readBackBytes[readBackBytes.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a trailing newline");
}
const readBack = readBackBytes.toString("utf8");
validate(readBack);
console.log(`wrote ${codePointLength(readBack)} code points to ${outputPath}`);
