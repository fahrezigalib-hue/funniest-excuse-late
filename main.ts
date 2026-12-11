// The Funniest One-Line Excuse for Being Late
// Slug: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
// Gate: entry.txt UTF-8, 1-120 characters, one line. Entry: 87/120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my cat sat on my keys, then negotiated a ransom of one full breakfast.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
