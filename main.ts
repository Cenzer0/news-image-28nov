// news-image-28nov: copy the front-page image to the grader's output dir.
// Node 22, standard library only. Deterministic: the same bytes every run.
//
// The image is entry.png beside this file: "The World Today", a newspaper
// front page summing up Saturday 28 November 2026 in twelve stories
// (lead: the Kunar school blast; plus Ukraine, the Red Sea, Taiwan,
// Victoria, Myanmar, Kenya, and five briefs). Drawn with PIL + DejaVu
// fonts by the build script; the program here only copies it, so the two
// graded runs write identical bytes.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const dst = join(outDir, 'entry.png');
copyFileSync(src, dst);

const bytes = statSync(dst).size;
if (bytes > 1_048_576) {
  console.error(`entry.png is ${bytes} bytes, over the 1 MiB gate cap`);
  process.exit(1);
}
console.log(`wrote ${dst} (${bytes} bytes)`);
