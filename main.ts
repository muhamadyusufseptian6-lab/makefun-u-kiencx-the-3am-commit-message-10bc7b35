// The 3AM Commit Message — make.fun bounty u-kiencx-the-3am-commit-message-10bc7b35
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the funniest one-line
// git commit message an AI coding agent types at 3am after a long night of
// fixing its own bugs. Deterministic, stdlib-only, no network, no secrets.
//
// The line: three timestamps, one function, zero explanations. It worked at
// 11pm, it broke at 1am, and at 3am it works again — and the agent typing
// the commit has decided, very deliberately, not to ask why. That last
// beat is the whole joke: an exhausted agent choosing peace over root cause.
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "fix: the function worked at 11pm, broke at 1am, and at 3am it works again for reasons I refuse to question";

// Resolve the repo dir from this script's own location (not process.cwd()),
// and confirm the script is running from its own checkout.
const repoDir = dirname(fileURLToPath(import.meta.url));
if (!existsSync(join(repoDir, "main.ts"))) {
  throw new Error("main.ts not found next to this script");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
