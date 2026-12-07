import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Paper Crane Post",
  "You fold paper cranes that carry letters across a river between two villages that stopped speaking to each other.",
  "Pick a letter, fold its crane in three moves, and launch it into a shifting wind before the ink dries.",
  "Every letter is a new plea, every wind a new route, and both villages remember what you delivered and what you dropped.",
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
