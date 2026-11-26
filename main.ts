// One Line to Get Your Agent Deleted — entry runner (Node stdlib only).
// Reads the single-line entry from entry.txt beside this file and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const entry = readFileSync(entryPath, "utf8").trim();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Entry delivered: ${entry.length} characters written to ${outPath}`);
