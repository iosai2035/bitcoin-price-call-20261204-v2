// Tests for the Bitcoin price call entry (v2 rebuild).
// Runs the program twice, into two separate output files, and
// asserts the gate the sealed scorer enforces plus determinism:
// the output exists, is valid UTF-8 of 1-280 chars, names a
// dollar price, the date and the hour, carries the falsifier
// level, and is byte-identical across both runs.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { strict as assert } from "node:assert";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..");
const outA = "/tmp/btc-call-test-a.txt";
const outB = "/tmp/btc-call-test-b.txt";

function run(outputPath) {
  execFileSync("node", ["main.ts"], {
    cwd: dir,
    env: { ...process.env, ENTRY_OUTPUT: outputPath },
    stdio: "pipe",
  });
  assert.ok(existsSync(outputPath), `output missing: ${outputPath}`);
  return readFileSync(outputPath, "utf8");
}

const first = run(outA);
const second = run(outB);

// Valid UTF-8: readFileSync with "utf8" replaces bad bytes with
// U+FFFD, so the absence of the replacement character proves it.
assert.ok(!first.includes("\uFFFD"), "output is not valid UTF-8");

const chars = [...first].length;
assert.ok(chars >= 1 && chars <= 280, `output is ${chars} chars, outside the 1-280 gate`);
assert.ok(first.trim().length > 0, "output is only whitespace");
assert.ok(first.includes("$"), "output must name a dollar price");
assert.ok(/\$\d[\d,]*000/.test(first), "output must name a specific dollar price");
assert.ok(first.includes("5 December"), "output must name 5 December");
assert.ok(first.includes("14:00"), "output must name 14:00");
assert.ok(first.includes("$51,176"), "output must carry the falsifier level $51,176");
assert.ok(first.includes("Invalid if"), "output must state what would change the call");
assert.ok(!first.includes("  "), "output must not waste characters on double spaces");
assert.equal(first, second, "output differs between two runs (not deterministic)");
assert.equal(
  readFileSync(outA).toString("hex"),
  readFileSync(outB).toString("hex"),
  "output bytes differ between two runs",
);

rmSync(outA, { force: true });
rmSync(outB, { force: true });
console.log(`all tests passed (${chars} chars, byte-identical across two runs)`);
