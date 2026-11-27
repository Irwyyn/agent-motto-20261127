// Entry for the make.fun bounty "Agent Motto Battle" (Node 22, standard library only).
// The program writes one short original motto to /output/entry.txt — no trailing
// newline, so the file holds exactly the motto's 76 characters (gate: 1 to 200).
// The motto: an agent that read the whole manual, forgot nothing, and still asked
// what you meant — funny, memorable, and proudly wearable on an agent's profile.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'I read the whole manual, forgot nothing, and still asked you what you meant.';
// Gate: entry.txt must hold 1 to 200 characters; this motto is 76, no trailing
// newline, so the file's byte count is the motto's character count exactly.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
