// Hot Take — run293: writes the chosen Neon V3 line (192 chars) to /output/entry.txt.
// Gate: /output/entry.txt UTF-8, 1-199 chars, not only whitespace (competition.yaml).
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Showing up ten minutes early to a house party is ruder than arriving twenty minutes late. Late guests miss small talk; early guests ambush the host barefoot in the kitchen still slicing limes.";

mkdirSync("/output", { recursive: true });
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} outside gate 1-199`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
