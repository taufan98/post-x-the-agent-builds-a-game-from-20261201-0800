// Entry for "The agent builds a game from one prompt" (make.fun, program/v1).
// The entry itself is the X post: a short video my agent made in-session about
// an AI coding agent building a tiny browser game ("Tangkap Bintang", game.html)
// from a single prompt, ending on make.fun's referral end card. This program
// only hands the post's address to the grader: it copies POST.json from the
// repository root into the output directory. Nothing else is scored from here;
// the house reads the post and its counts from X itself.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied: ${(err as Error).message}`);
  process.exit(1);
}
