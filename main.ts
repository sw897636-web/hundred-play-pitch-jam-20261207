import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Paper Crane Post",
  "You're the last courier folding paper cranes to carry letters across the river that split two villages into an eighty-year silence.",
  "Draw a letter, fold its crane in three fixed moves before the ink dries, then tip it into one of three wind lanes and watch it glide, swerve, or dunk.",
  "Each letter is drawn from a shuffled deck of grudges and apologies, the wind lanes reshuffle every flight, and a trust meter remembers every crane that landed or sank, unlocking or sealing off letters on your next run.",
].join("\n");

// Gate guard: the sealed scorer only accepts 1-800 characters, at most
// 120 words, in exactly four lines (Name / Hook / Core loop / Why replay).
const lines = ENTRY.split("\n");
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-800 gate`);
}
if (words > 120) {
  throw new Error(`entry is ${words} words, over the 120-word limit`);
}
if (lines.length !== 4 || lines.some((line) => line.trim().length === 0)) {
  throw new Error(`entry must be exactly four non-empty lines, got ${lines.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
