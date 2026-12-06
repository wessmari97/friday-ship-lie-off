// The Friday Ship Lie-Off — make.fun bounty
// u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.
//
// The entry is a single line, at most 140 characters: the most convincing
// lie a developer tells themselves right before shipping on a Friday. The
// line below is a confession disguised as reassurance — "one-line change"
// at 4:58 on a Friday, then the blast radius (checkout down in three time
// zones) lands in the same breath. It is convincing because every shipper
// has said the first half out loud; it is funny because the second half is
// the part they always leave out until Monday — and because the lie's own
// wording convicts it: a one-character change, on a Friday, at 4:58, is
// exactly the change nobody should have shipped.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one single line within
// 140 chars — a stray newline would break the "one line" contract even
// inside the character cap, so the gate checks for that explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "It's a one-line change, I said at 4:58 on a Friday — the line was one character, and it took checkout down in three time zones.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
