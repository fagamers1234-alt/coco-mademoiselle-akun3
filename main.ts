// The Coco Mademoiselle Copycat Perfume Recipe Contest — entry for make.fun
// competition u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
//
// Writes ONE short, simple DIY perfume recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: an original inspired-by blend ("Mademoiselle at Home"), built from
// the public notes — Sicilian orange and bergamot on top; May rose, jasmine
// and lychee in the heart; patchouli, vetiver, vanilla and white musk at the
// base. Beginner-simple: ordinary ingredients, household equipment, one
// 10 ml spray bottle, no specialist tools.
const ENTRY = `Mademoiselle at Home: a 10-minute inspired-by blend

You need: a small 10 ml spray bottle, a shot glass, perfumer's alcohol or plain vodka, distilled water, and a coffee filter.

Top: 8 drops Sicilian orange, 5 drops bergamot.
Heart: 4 drops May rose, 3 drops jasmine, 2 drops lychee oil (or 1 tsp strained lychee juice).
Base: 3 drops patchouli, 2 drops vetiver, 2 drops vanilla, 3 drops white musk.

Mix: stir the oils into 8 ml alcohol, rest 10 minutes, add 2 ml distilled water, shake, filter into the bottle, and let it sit overnight before wearing.
Wear it on warm skin, not clothes, and it stays close and bright for hours.`;

// Gate validation BEFORE writing: non-empty, at most 2000 chars, and every
// public note of the fragrance must appear in the recipe.
const NOTES = [
  "orange",
  "bergamot",
  "rose",
  "jasmine",
  "lychee",
  "patchouli",
  "vetiver",
  "vanilla",
  "musk",
];
if (ENTRY.length < 1 || ENTRY.length > 2000) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-2000`);
}
for (const note of NOTES) {
  if (!ENTRY.toLowerCase().includes(note)) {
    throw new Error(`entry is missing fragrance note: ${note}`);
  }
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
