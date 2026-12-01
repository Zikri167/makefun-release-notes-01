import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "BUG-4815 fixed: 90 seconds searching for phone by its own flashlight. Phone was in the flashlight hand the whole time.";

if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r") ||
  ENTRY.trim().length === 0
) {
  console.error("entry failed validation");
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", ENTRY, "utf8");
process.exit(0);
