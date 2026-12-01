// Pitch a Game in One Line — make.fun entry
// Writes one plain-text line to /output/entry.txt:
// a single line of at most 140 characters pitching an original
// game — its name, its hook, and a moment of play.
// Gate: UTF-8, 1-140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Echo Atlas: map a lightless cave by shouting into the dark — the map you draw becomes real, so one wrong line can wall you in.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-140
// characters, not only white space, as a single line. Fail loudly
// instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
