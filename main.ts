import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "refactor: at 3 in the morning I introduced every function to its neighbours, renamed the shy ones, and the codebase has never felt more alive.";

function validate(text: string, label: string): void {
  if (text.trim().length === 0) {
    throw new Error(`${label} must not be only whitespace`);
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(
      `${label} must be 1-160 characters, got ${text.length}`,
    );
  }
  if (/[\r\n]/.test(text.trim())) {
    throw new Error(`${label} must be a single line`);
  }
  const sentences = text
    .trim()
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`${label} must be one sentence, got ${sentences.length}`);
  }
}

validate(line, "entry line");

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line, "utf8");

const readBack = readFileSync(outputPath, "utf8");
validate(readBack, "entry.txt");
if (readBack !== line) {
  throw new Error("entry.txt read-back does not match the entry line");
}
