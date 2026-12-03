import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { vercelCommand } from "../scripts/vercel-command";

test("explicit CLI path preserves arguments without shell or PATH resolution", () => {
  const root = mkdtempSync(join(tmpdir(), "cnp-vercel path-"));
  try {
    mkdirSync(join(root, "dist"));
    writeFileSync(join(root, "package.json"), JSON.stringify({ name: "vercel", version: "64.5.0", bin: { vercel: "./dist/vc.js" } }));
    writeFileSync(join(root, "dist", "vc.js"), "console.log(JSON.stringify(process.argv.slice(2)))");
    const args = ["api", "/v9/projects/example?teamId=company&literal=value", "a b", "& echo unsafe", "$(echo unsafe)"];
    const command = vercelCommand(root, args);
    assert.equal(command.executable, process.execPath);
    const result = spawnSync(command.executable, command.args, { shell: false, encoding: "utf8", env: { ...process.env, PATH: "" } });
    assert.equal(result.status, 0);
    assert.deepEqual(JSON.parse(result.stdout), args);
    assert.throws(() => vercelCommand(undefined, []), /absolute trusted/);
    assert.throws(() => vercelCommand("relative/path", []), /absolute trusted/);
    assert.throws(() => vercelCommand(root, ["bad\0argument"]), /Invalid CLI/);
    for (const manifest of [
      { name: "other", version: "64.5.0", bin: { vercel: "./dist/vc.js" } },
      { name: "vercel", version: "0.0.0", bin: { vercel: "./dist/vc.js" } },
      { name: "vercel", version: "64.5.0", bin: { vercel: "../outside.js" } },
    ]) {
      writeFileSync(join(root, "package.json"), JSON.stringify(manifest));
      assert.throws(() => vercelCommand(root, []), /Expected the trusted/);
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});
