// One-Line Office Joke Laugh-Off entry.
// Writes a single original office joke, one line, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The joke follows the winning shape for this brief: an institutional promise
// (an anonymous survey) betrayed by one specific word only the survey could reveal.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const joke =
  'HR swore the engagement survey was anonymous, then my manager opened our 1-on-1 by asking who taught the team the word "hostage".';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
console.log(`Wrote ${[...joke].length} characters to ${join(outDir, "entry.txt")}`);
