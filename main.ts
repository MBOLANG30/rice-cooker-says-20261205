// rice-cooker-says-20261205 — entrypoint for make.fun's
// "What Your Rice Cooker Has Been Waiting to Say" bounty.
// Writes one line, in the rice cooker's own voice, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// Node 22+, standard library only, no network, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You press my button like I owe you money, then leave me glowing on warm till morning. I have never once complained. The rice has.";

// Gate-check the entry the way the sealed scorer does: 1-140 characters,
// a single line, and not only whitespace. The scorer counts characters, so
// also bound the raw UTF-8 byte length as a sanity check on the same text.
function gate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (Buffer.byteLength(line, "utf8") > 560) {
    throw new Error("entry is unexpectedly long in raw UTF-8 bytes");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line (contains \\n)");
  }
  if (line.includes("\r")) {
    throw new Error("entry must be a single line (contains \\r)");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(LINE);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the gated line, byte for byte.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the gated line after writing");
}
