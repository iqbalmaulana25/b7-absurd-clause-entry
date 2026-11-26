// The Absurd Clause Contest
// One absurd terms-of-service clause (1..200 characters), written to
// /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Deadpan boilerplate until the ambush: a numbered section, a monthly
// schedule, and a kitchen appliance subpoenaed to testify in court.
const line =
  "Section 14.3: by using this service you agree that, on the third Tuesday of each month, your toaster may be subpoenaed to testify against you in small-claims court.";

// The gate counts the file at 1..200 characters including the newline,
// so refuse anything that would fail it before writing.
function checkLine(text: string): void {
  if (text.includes("\n") || text.trim().length === 0 || text.length + 1 > 200) {
    throw new Error(`entry line breaks the gate: ${text.length} characters`);
  }
}

checkLine(line);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log("entry:", line);
