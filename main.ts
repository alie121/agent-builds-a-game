// Entry for make.fun's "The agent builds a game from one prompt" bounty.
//
// What this program does is small on purpose: the entry itself is the X post,
// a short video of an AI agent building a tiny browser game (Meteor Dodge)
// from a single prompt. This program hands the house that post's address by
// copying POST.json from the repository into /output, where the gate reads it.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It prints nothing on success and exits non-zero if POST.json is missing.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

// Read the post address first so a placeholder or broken POST.json fails here
// with a clear message instead of silently handing the gate a bad file.
let postUrl: unknown;
try {
  const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
  postUrl = (JSON.parse(raw) as { url?: unknown }).url;
} catch (err) {
  console.error(`could not read POST.json: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof postUrl !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(postUrl)) {
  console.error(`POST.json does not name a real X post URL: ${String(postUrl)}`);
  process.exit(1);
}

try {
  copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json: ${(err as Error).message}`);
  process.exit(1);
}
