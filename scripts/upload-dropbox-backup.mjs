import assert from "node:assert/strict";
import { config } from "dotenv";
import { cleanupExpiredBackups, backupPattern } from "./backup-retention.mjs";
import { transferBackup } from "./dropbox-backup-transfer.mjs";

config({ path: ".env.local", quiet: true });
config({ path: ".env.backup.local", quiet: true });
let stage = "configuration";
async function main() {
  const filename = process.argv[2];
  const mode = process.env.BACKUP_ENV ?? "development";
  assert.match(filename ?? "", backupPattern(mode), "Supply an encrypted archive filename matching the backup environment.");
  const clientId = process.env.DROPBOX_APP_KEY;
  const clientSecret = process.env.DROPBOX_APP_SECRET;
  const refreshToken = process.env.DROPBOX_REFRESH_TOKEN;
  assert.ok(clientId && clientSecret && refreshToken, "Dropbox authorization is not configured.");
  stage = "authorization";
  const tokenResponse = await fetch("https://api.dropbox.com/oauth2/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: clientId, client_secret: clientSecret }), signal: AbortSignal.timeout(30_000) });
  assert.ok(tokenResponse.ok, "Dropbox could not renew access.");
  const token = await tokenResponse.json();
  assert.ok(typeof token.access_token === "string", "Dropbox access response was incomplete.");
  const request = async (endpoint, args, bytes) => {
    stage = endpoint;
    const content = bytes !== undefined;
    const headers = content ? { Authorization: `Bearer ${token.access_token}`, "Dropbox-API-Arg": JSON.stringify(args) } : { Authorization: `Bearer ${token.access_token}`, "content-type": "application/json" };
    if (bytes !== null && content) headers["content-type"] = "application/octet-stream";
    const response = await fetch(`https://${content ? "content" : "api"}.dropboxapi.com/2/${endpoint}`, { method: "POST", headers, body: content ? bytes : JSON.stringify(args), signal: AbortSignal.timeout(content ? 600_000 : 30_000) });
    assert.ok(response.ok, `Dropbox request failed (HTTP ${response.status}); existing backups preserved.`);
    return response;
  };
  const metadata = await transferBackup(`.recovery/${filename}`, `/${filename}`, request, { verifyOnly: process.argv.includes("--verify") });
  stage = "retention";
  const expiredBackupsDeleted = process.argv.includes("--cleanup") ? await cleanupExpiredBackups(async (endpoint, body) => (await request(endpoint, body)).json(), metadata, Date.now(), mode) : 0;
  console.log(JSON.stringify({ uploaded: filename, bytes: metadata.size, downloadChecksumVerified: true, encrypted: true, recoveryKeyUploaded: false, expiredBackupsDeleted }));
}
main().catch(() => { console.error(`BACKUP_TRANSFER_FAILED stage=${stage}; credentials withheld; local archive preserved.`); process.exitCode = 1; });
