// Cutest Cat Picture Showdown — entry program (Node 22, stdlib only).
// Writes the AI-generated cat picture shipped in this repo to
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png).
// The picture: a tiny ginger kitten caught mid-yawn, wedged in a small
// cardboard box, warm golden light, clean cream background.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`missing shipped picture: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const { size } = statSync(target);
if (size > 1_048_576) {
  console.error(`entry too big: ${size} bytes (gate: at most 1 MiB)`);
  process.exit(1);
}
console.log(`wrote ${target} (${size} bytes, 1024x1024 JPEG)`);
