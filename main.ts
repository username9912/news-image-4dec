// News image 4 December 2026 entry program (Node 22, standard library only).
// Copies the drawn entry.png beside this file to the output directory.
// Outside the grader container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

copyFileSync(source, target);

const size = statSync(target).size;
const CAP = 1048576;
if (size > CAP) {
  console.error(`entry.png is ${size} bytes, over the ${CAP} byte cap`);
} else {
  console.error(`entry.png copied: ${size} bytes, within the ${CAP} byte cap`);
}
