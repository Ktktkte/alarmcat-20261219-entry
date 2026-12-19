// World's Worst Alarm Clock: Wake the Cat — make.fun entry.
//
// The whole program does one thing: it copies the finished picture
// (assets/entry.png, a hopeless little alarm clock doing everything at
// once — trumpet, cooking pot, kicking, sweating — while a giant orange
// cat sleeps blissfully on top of it, one paw muffling its bell) into
// the output directory as entry.png.
//
// The asset path is resolved relative to this script file itself, never
// from the process working directory, because the grader may start node
// from somewhere else entirely. The output directory comes from
// $MAKEFUN_OUTPUT_DIR and falls back to /output. We only ever create
// the output directory (recursively) and copy the file in; we never
// delete the output directory, which may be a mount point.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Directory that holds this main.ts file, wherever node was launched from.
const entryDir = dirname(fileURLToPath(import.meta.url));

// The picture that ships with the entry, next to main.ts under assets/.
const assetPath = join(entryDir, "assets", "entry.png");

// Where the grader expects the result: $MAKEFUN_OUTPUT_DIR, else /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.png");

try {
  // Make sure the output directory exists; recursive mkdir is a no-op
  // when it is already there (including when it is a bind mount).
  mkdirSync(outputDir, { recursive: true });

  // Copy the picture in. Running twice simply overwrites with the same
  // bytes, so repeat runs are idempotent.
  copyFileSync(assetPath, outputPath);

  const { size } = statSync(outputPath);
  console.log(`wrote ${outputPath} (${size} bytes)`);
} catch (error) {
  // Fail loudly with a nonzero exit so a broken run is never mistaken
  // for a valid entry.
  console.error(`failed to write ${outputPath}:`, error);
  process.exit(1);
}
