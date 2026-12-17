import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { backupPattern } from "./backup-retention.mjs";

async function run(script, args) {
  return new Promise((resolve, reject) => {
    const command = script.endsWith(".ts") ? ["node_modules/tsx/dist/cli.mjs", script, ...args] : [script, ...args];
    const child = spawn(process.execPath, command, { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    let diagnostic = "";
    child.stdout.on("data", (chunk) => { output += chunk.toString(); });
    child.stderr.on("data", chunk => { diagnostic = (diagnostic + chunk.toString()).slice(-2000); });
    child.once("error", () => reject(new Error("Backup command could not start.")));
    child.once("exit", (code) => {
      const stage = diagnostic.match(/BACKUP_TRANSFER_FAILED stage=([a-z_/0-9]+);/)?.[1];
      if (code === 0) resolve(output);
      else reject(new Error(`Daily backup failed during ${script.endsWith(".ts") ? "capture" : `transfer${stage ? ` (${stage})` : ""}`}; no further retention cleanup performed.`));
    });
  });
}
try {
  const mode = process.env.BACKUP_ENV ?? "development";
  const pattern = backupPattern(mode);
  const output = await run("scripts/backup-development.ts", ["backup"]);
  const filename = JSON.parse(output.trim()).backup;
  assert.ok(pattern.test(filename), "Backup filename differs from environment.");
  assert.ok(filename, "Encrypted backup filename missing.");
  const result = await run("scripts/upload-dropbox-backup.mjs", [filename, "--cleanup"]);
  console.log(result.trim());
} catch (error) {
  console.error(error instanceof Error && error.message.startsWith("Daily backup failed during ") ? error.message : "Daily backup failed; credentials withheld. Retention runs only after successful creation/upload/download verification.");
  process.exitCode = 1;
}
