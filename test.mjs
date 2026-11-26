// TDD-lite checks for the 3AM Commit Message entry (kit gate, competition.yaml).
// Run: node test.mjs — exits 0 only if every check passes.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const main = join(dir, "main.ts");
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
};

// 1. main.ts exists and is stdlib-only (no imports outside node: builtins).
const src = readFileSync(main, "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']|require\(\s*["']([^"']+)["']\)/g)].map(
  (m) => m[1] || m[2]
);
check(
  "stdlib-only",
  imports.every((i) => i.startsWith("node:")),
  `imports: ${imports.join(", ") || "(none)"}`
);

// 2. Two runs write identical entry.txt (determinism), into a temp output dir.
const run = () => {
  const out = mkdtempSync(join(tmpdir(), "3am-commit-"));
  execFileSync(process.execPath, [main], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
    stdio: "pipe",
  });
  return readFileSync(join(out, "entry.txt"), "utf8");
};
const first = run();
const second = run();
check("deterministic", first === second);

// 3. Gate: 1–139 characters, not only whitespace.
const len = [...first].length;
check("length 1-139", len >= 1 && len <= 139, `${len} characters`);
check("not only whitespace", first.trim().length > 0);

// 4. Format: exactly one line, no trailing newline, reads as a commit message.
check("single line", !first.includes("\n") && !first.includes("\r"));
check("no trailing newline", !first.endsWith("\n"));
check("starts with commit prefix", /^(fix|feat|chore|refactor|docs|test):/.test(first));

console.log(`\nentry: ${JSON.stringify(first)} (${len} chars)`);
if (failures > 0) {
  console.log(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("all checks passed");
