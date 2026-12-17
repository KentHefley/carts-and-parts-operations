import assert from "node:assert/strict";
import { createReadStream, createWriteStream } from "node:fs";
import { open, readFile, unlink } from "node:fs/promises";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { createGzip, createGunzip, gunzipSync } from "node:zlib";
import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";
import { createInterface } from "node:readline";

const magic = Buffer.from("CNPBACK2");
export const maxBackupFileBytes = 64 * 1024 * 1024;
export const maxBackupRawBytes = 2 * 1024 * 1024 * 1024;
const maxDecodedBytes = 3 * 1024 * 1024 * 1024;

export async function writeArchive(filename, key, header, files) {
  const partial = filename + ".partial";
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(magic);
  const handle = await open(partial, "wx", 0o600);
  await handle.write(Buffer.concat([magic, iv, Buffer.alloc(16)]));
  await handle.close();
  try {
    async function* records() {
      yield JSON.stringify({ ...header, version: 2 }) + "\n";
      let count = 0;
      let bytes = 0;
      for await (const file of files) {
        assert.ok(file.size <= maxBackupFileBytes, "Backup individual file exceeds 64 MiB limit.");
        bytes += file.size;
        assert.ok(bytes <= maxBackupRawBytes, "Backup raw files exceed 2 GiB limit.");
        yield JSON.stringify({ file }) + "\n";
        count++;
      }
      yield JSON.stringify({ end: true, count, bytes }) + "\n";
    }
    await pipeline(records(), createGzip(), cipher, createWriteStream(partial, { flags: "a", mode: 0o600 }));
    const output = await open(partial, "r+");
    try { await output.write(cipher.getAuthTag(), 0, 16, 20); } finally { await output.close(); }
    // Unique random archive names; never replace an existing completed archive.
    const { link } = await import("node:fs/promises");
    await link(partial, filename);
  } finally { await unlink(partial).catch(error => { if (error.code !== "ENOENT") throw error; }); }
}

async function* lines(filename) {
  const input = createReadStream(filename);
  const reader = createInterface({ input, crlfDelay: Infinity });
  try {
    for await (const line of reader) {
      assert.ok(line.length <= 96 * 1024 * 1024, "Backup record exceeds safe size.");
      yield JSON.parse(line);
    }
  } finally { reader.close(); input.destroy(); }
}

export async function openArchive(filename, key) {
  const handle = await open(filename, "r");
  const prefix = Buffer.alloc(36);
  try { const result = await handle.read(prefix, 0, 36, 0); assert.equal(result.bytesRead, 36, "Backup header is incomplete."); } finally { await handle.close(); }
  const version = prefix.subarray(0, 8).toString();
  assert.ok(["CNPBACK1", "CNPBACK2"].includes(version), "Unrecognized backup format.");
  const decipher = createDecipheriv("aes-256-gcm", key, prefix.subarray(8, 20));
  decipher.setAAD(prefix.subarray(0, 8));
  decipher.setAuthTag(prefix.subarray(20, 36));
  if (version === "CNPBACK1") {
    const bytes = await readFile(filename);
    const archive = JSON.parse(gunzipSync(Buffer.concat([decipher.update(bytes.subarray(36)), decipher.final()]), { maxOutputLength: 512 * 1024 * 1024 }).toString());
    assert.equal(archive.version, 1);
    return { header: archive, files: async function* () { yield* archive.files; }, close: async () => {} };
  }
  const scratch = filename + "." + randomBytes(12).toString("hex") + ".restore-records";
  try {
    let decoded = 0;
    const limit = new Transform({ transform(chunk, encoding, callback) {
      decoded += chunk.length;
      callback(decoded > maxDecodedBytes ? new Error("Backup decoded size exceeds 3 GiB limit.") : null, chunk);
    } });
    // Authenticate the complete ciphertext before exposing any record to a restore.
    await pipeline(createReadStream(filename, { start: 36 }), decipher, createGunzip(), limit, createWriteStream(scratch, { flags: "wx", mode: 0o600 }));
    let header;
    let count = 0;
    let bytes = 0;
    let ended = false;
    for await (const record of lines(scratch)) {
      if (!header) { assert.equal(record.version, 2); header = record; continue; }
      assert.ok(!ended, "Unexpected records after backup footer.");
      if (record.end === true) { assert.equal(record.count, count); assert.equal(record.bytes, bytes); ended = true; }
      else { assert.ok(record.file && Number.isSafeInteger(record.file.size) && record.file.size >= 0 && record.file.size <= maxBackupFileBytes, "Invalid backup file record."); count++; bytes += record.file.size; assert.ok(bytes <= maxBackupRawBytes); }
    }
    assert.ok(header && ended, "Backup footer is missing.");
    return { header, files: async function* () { for await (const record of lines(scratch)) if (record.file) yield record.file; }, close: async () => { await unlink(scratch); } };
  } catch (error) { await unlink(scratch).catch(() => {}); throw error; }
}
