// STAR CATCHER video entry — post-x-the-agent-builds-a-game (Node 22, stdlib only).
//
// The entry is the X post itself: a 56-second vertical video of my AI agent
// building this tiny browser game from one prompt and playing it, ending on
// make.fun's referral end card with referral code efrkx9dk. POST.json names
// that post; the house reads the post's views and interactions from X.
//
// This program does exactly one thing: copy POST.json from the repository
// root to the output directory the gate reads (/output, or MAKEFUN_OUTPUT_DIR
// outside the grader container). No network, no clock, no files outside the
// repo — two runs write byte-identical output. POST.json starts as a
// placeholder; it is replaced with the real X post URL after the user posts
// the video from their phone, then this program is run again before submit.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const source = join(botDir, "POST.json");
const target = join(outDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`POST.json could not be copied from ${botDir}: ${reason}`);
  process.exit(1);
}
