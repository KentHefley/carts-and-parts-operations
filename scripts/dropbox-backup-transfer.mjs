import assert from "node:assert/strict";
import { open, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createHash } from "node:crypto";

export async function fileHash(filename) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(filename)) hash.update(chunk);
  return hash.digest("hex");
}

/** Sequential upload sessions bound memory and never overwrite a completed archive. */
export async function transferBackup(filename, target, request, { verifyOnly = false, chunkBytes = 8 * 1024 * 1024 } = {}) {
  const size = (await stat(filename)).size;
  assert.ok(size >= 36 && size <= 3 * 1024 * 1024 * 1024, "Backup encrypted size exceeds supported range.");
  const handle = await open(filename, "r");
  let metadata;
  const localHash = await fileHash(filename);
  try {
    const magic = Buffer.alloc(8);
    await handle.read(magic, 0, 8, 0);
    assert.ok(["CNPBACK1", "CNPBACK2"].includes(magic.toString()), "Only encrypted recovery archives may be uploaded.");
    if (verifyOnly) metadata = await (await request("files/get_metadata", { path: target })).json();
    else {
      const session = await (await request("files/upload_session/start", { close: false }, Buffer.alloc(0))).json();
      assert.ok(typeof session.session_id === "string" && session.session_id.length > 0, "Dropbox upload session missing.");
      let offset = 0;
      while (offset < size) {
        const chunk = Buffer.alloc(Math.min(chunkBytes, size - offset));
        const { bytesRead } = await handle.read(chunk, 0, chunk.length, offset);
        assert.equal(bytesRead, chunk.length, "Backup file changed during transfer.");
        await request("files/upload_session/append_v2", { cursor: { session_id: session.session_id, offset }, close: false }, chunk);
        offset += bytesRead;
      }
      metadata = await (await request("files/upload_session/finish", { cursor: { session_id: session.session_id, offset }, commit: { path: target, mode: "add", autorename: false, strict_conflict: true, mute: true } }, Buffer.alloc(0))).json();
    }
  } finally { await handle.close(); }
  assert.equal(metadata.size, size, "Dropbox reported a different file size.");
  assert.ok(typeof metadata.id === "string" && typeof metadata.rev === "string", "Dropbox file identity is missing.");
  const response = await request("files/download", { path: target }, null);
  const downloaded = JSON.parse(response.headers.get("Dropbox-API-Result") ?? "{}");
  assert.equal(downloaded.id, metadata.id, "Backup identity changed before verification.");
  assert.equal(downloaded.rev, metadata.rev, "Backup revision changed before verification.");
  const hash = createHash("sha256");
  let downloadedBytes = 0;
  assert.ok(response.body, "Dropbox verification download body missing.");
  for await (const chunk of response.body) {
    downloadedBytes += chunk.length;
    assert.ok(downloadedBytes <= size, "Dropbox verification download exceeds expected size.");
    hash.update(chunk);
  }
  assert.equal(downloadedBytes, size, "Dropbox verification download is incomplete.");
  assert.equal(hash.digest("hex"), localHash, "Dropbox backup checksum differs; local backup preserved.");
  assert.equal(await fileHash(filename), localHash, "Local backup changed during verification.");
  return metadata;
}
