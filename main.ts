import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rename the Planet — winning line (123 chars, inside the 1-200 gate).
// Winner of an 8-candidate head-to-head scored on the kit's criteria
// (funny / why earns the name / fresh angle / tight wording) — see NOTES.md.
// Venus's day (243 Earth days) outlasts its year (225 days): the one planet
// where a shift genuinely runs longer than a year, so the name is earned by
// a fact no other planet shares, and the payoff is a real consequence.
const LINE =
  "Rename Venus 'The Overtime Shift' — its day lasts longer than its year, so it clocks out after next year has already begun.";

// Hard gate: the sealed scorer only accepts 1-200 UTF-8 chars, not only
// whitespace. Refuse to emit anything outside that range.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${chars}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Verify what was actually written: the file must round-trip to the same
// line, still inside the 1-200 gate (the trailing newline is not counted
// by the scorer's character check, but the line itself must be exact).
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written !== LINE || [...written].length !== chars) {
  throw new Error("entry.txt round-trip mismatch — refusing to leave a bad file");
}
