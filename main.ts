// Pillow Alibi — writes one funny line spoken by a pillow defending
// itself for making its owner late (gate: 1-160 characters) to entry.txt.
// Node standard library only; no network, no dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line = readFileSync(join(here, "entry.txt"), "utf8")
  .replace(/^\uFEFF/, "")
  .trim();

// Keep the alibi anchored to the brief: the pillow, the alarm, the delay.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.includes("\n") ||
  !line.toLowerCase().includes("alarm")
) {
  throw new Error(
    `alibi must be one line of 1-160 characters; got ${line.length}`,
  );
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
