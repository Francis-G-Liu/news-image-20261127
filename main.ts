// News-image entry (Node 22, standard library only): the poster this repo
// holds is copied to /output/entry.png. The poster was designed in this
// repo (poster.html) and rendered to entry.png with headless Chromium; the
// program itself only copies the finished file, so both runs of the grader
// write the same bytes. It also refuses an image over the 1 MiB limit.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');

copyFileSync(source, target);

const size = statSync(target).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}
console.log(`wrote ${target} (${size} bytes)`);
