import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, readFile, writeFile, rm, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createCipheriv, randomBytes } from "node:crypto";
import { gzipSync } from "node:zlib";
import { writeArchive, openArchive } from "../scripts/backup-archive.mjs";
import { transferBackup } from "../scripts/dropbox-backup-transfer.mjs";

async function fixture(fn) {
  const folder = await mkdtemp(path.join(tmpdir(), "cnp-backup-test-"));
  try { await fn(folder); } finally { await rm(folder, { recursive: true, force: true }); }
}
const header = { environment: "development", tables: {}, dump: "ZHVtcA==", dumpHash: "test" };
const files = [{ key: "development/test", size: 3, type: "text/plain", data: "YWJj", sha256: "test" }];

test("streamed archive restores ordered records and cleans plaintext after close", () => fixture(async folder => {
  const filename = path.join(folder, "test.cnpbackup");
  const key = randomBytes(32);
  await writeArchive(filename, key, header, files);
  const opened = await openArchive(filename, key);
  assert.equal(opened.header.version, 2);
  assert.deepEqual(await Array.fromAsync(opened.files()), files);
  await opened.close();
  assert.deepEqual(await readdir(folder), ["test.cnpbackup"]);
  await assert.rejects(writeArchive(filename, key, header, []));
  const unchanged = await openArchive(filename, key);
  assert.deepEqual(await Array.fromAsync(unchanged.files()), files);
  await unchanged.close();
}));

test("wrong key, truncated ciphertext and tampering expose no restore records", () => fixture(async folder => {
  const filename = path.join(folder, "test.cnpbackup");
  const key = randomBytes(32);
  await writeArchive(filename, key, header, files);
  await assert.rejects(openArchive(filename, randomBytes(32)));
  const bytes = await readFile(filename);
  const changed = Buffer.from(bytes); changed[changed.length - 4] ^= 1;
  await writeFile(filename, changed);
  await assert.rejects(openArchive(filename, key));
  await writeFile(filename, bytes.subarray(0, bytes.length - 5));
  await assert.rejects(openArchive(filename, key));
  assert.deepEqual(await readdir(folder), ["test.cnpbackup"]);
}));

test("legacy encrypted archives remain readable with the existing key", () => fixture(async folder => {
  const filename = path.join(folder, "old.cnpbackup");
  const key = randomBytes(32), iv = randomBytes(12), magic = Buffer.from("CNPBACK1");
  const cipher = createCipheriv("aes-256-gcm", key, iv); cipher.setAAD(magic);
  const encrypted = Buffer.concat([cipher.update(gzipSync(JSON.stringify({ ...header, version: 1, files }))), cipher.final()]);
  await writeFile(filename, Buffer.concat([magic, iv, cipher.getAuthTag(), encrypted]));
  const opened = await openArchive(filename, key);
  assert.equal(opened.header.version, 1);
  assert.deepEqual(await Array.fromAsync(opened.files()), files);
  await opened.close();
}));

test("producer failure never leaves a completed or partial archive", () => fixture(async folder => {
  async function* broken() { yield files[0]; throw Error("storage read failed"); }
  await assert.rejects(writeArchive(path.join(folder, "broken.cnpbackup"), randomBytes(32), header, broken()));
  assert.deepEqual(await readdir(folder), []);
}));

test("streaming capture and restore exceed the former 250 MiB total limit", () => fixture(async folder => {
  const filename = path.join(folder, "large.cnpbackup");
  const key = randomBytes(32);
  const size = 32 * 1024 * 1024;
  const data = Buffer.alloc(size, 97).toString("base64");
  async function* largeFiles() { for (let i = 0; i < 9; i++) yield { ...files[0], key: `development/${i}`, size, data }; }
  await writeArchive(filename, key, header, largeFiles());
  const opened = await openArchive(filename, key);
  try {
    let total = 0, count = 0;
    for await (const file of opened.files()) { assert.equal(Buffer.from(file.data, "base64").length, size); total += file.size; count++; }
    assert.equal(count, 9); assert.equal(total, 288 * 1024 * 1024);
  } finally { await opened.close(); }
}));

async function transferFixture(folder, fail = "") {
  const filename = path.join(folder, "transfer.cnpbackup");
  const bytes = Buffer.concat([Buffer.from("CNPBACK2"), randomBytes(100)]);
  await writeFile(filename, bytes);
  const chunks = [], calls = [];
  const metadata = { id: "id:test", rev: "abc123", size: bytes.length };
  const request = async (endpoint, args, body) => {
    calls.push({ endpoint, args });
    if (endpoint.endsWith("start")) return Response.json({ session_id: "session" });
    if (endpoint.endsWith("append_v2")) {
      assert.equal(args.cursor.offset, chunks.reduce((s,x)=>s+x.length,0));
      assert.ok(body.length <= 16);
      if (fail === "append") throw Error("uncertain append");
      chunks.push(body); return new Response();
    }
    if (endpoint.endsWith("finish")) {
      assert.equal(args.cursor.offset, bytes.length);
      assert.equal(args.commit.mode, "add"); assert.equal(args.commit.strict_conflict, true); assert.equal(args.commit.autorename, false);
      if (fail === "conflict") throw Error("conflict");
      assert.deepEqual(Buffer.concat(chunks), bytes); return Response.json(metadata);
    }
    if (endpoint.endsWith("get_metadata")) return Response.json(metadata);
    if (endpoint.endsWith("download")) return new Response(fail === "checksum" ? Buffer.alloc(bytes.length) : bytes, { headers: { "Dropbox-API-Result": JSON.stringify({ ...metadata, rev: fail === "revision" ? "different" : metadata.rev }) } });
    throw Error("unexpected endpoint");
  };
  return { filename, bytes, request, calls, metadata };
}

test("multi-chunk upload verifies exact offsets, commit protection and streamed checksum", () => fixture(async folder => {
  const f = await transferFixture(folder);
  assert.deepEqual(await transferBackup(f.filename, "/backup", f.request, { chunkBytes: 16 }), f.metadata);
  assert.equal(f.calls.filter(x=>x.endpoint.endsWith("append_v2")).length, 7);
}));

test("uncertain append, name conflict, revision mismatch and checksum failure never report verification", () => fixture(async folder => {
  for (const failure of ["append", "conflict", "revision", "checksum"]) {
    const f = await transferFixture(folder, failure);
    await assert.rejects(transferBackup(f.filename, "/backup", f.request, { chunkBytes: 16 }));
    assert.deepEqual(await readFile(f.filename), f.bytes);
    if (failure === "append") assert.equal(f.calls.some(x=>x.endpoint.endsWith("finish")), false);
  }
}));

test("verify-only mode never starts or commits an upload", () => fixture(async folder => {
  const f = await transferFixture(folder);
  await transferBackup(f.filename, "/backup", f.request, { verifyOnly: true });
  assert.deepEqual(f.calls.map(x=>x.endpoint), ["files/get_metadata", "files/download"]);
}));
