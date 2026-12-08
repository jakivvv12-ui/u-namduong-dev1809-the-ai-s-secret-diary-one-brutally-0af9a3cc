import { mkdirSync, writeFileSync } from "node:fs";

// The AI's Secret Diary: one brutally honest line about the boss.
// Machine-eyed, specific, quietly devastating: the boss keeps asking
// for summaries of a meeting he never attends. One sentence, no setup,
// counted like only an assistant counting would count it.
const LINE =
  "He has asked me to summarize the same meeting fourteen times and still has not attended it once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
