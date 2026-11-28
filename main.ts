// main.ts — entry program for makefun-x-reposts-02.
//
// The entry is a list of the entrant's own X posts, held in POSTS.json at the
// repository root. All this program has to do is copy that file into the
// output directory the grader reads, so the house can read the list and then
// fetch each post's public counts itself.
//
// The repository directory comes from MAKEFUN_BOT_DIR and the output
// directory from MAKEFUN_OUTPUT_DIR, falling back to "." and "out" so the
// program also runs by hand with plain `node main.ts`.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
copyFileSync(join(repoDir, "POSTS.json"), destination);
if (!existsSync(destination)) {
  throw new Error("POSTS.json was not written to the output directory");
}
