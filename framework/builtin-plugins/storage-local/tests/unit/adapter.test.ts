import { describe, it, expect, beforeEach, afterEach } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalStorageAdapter } from "../../src/adapter";
import { InvalidKey, ObjectNotFound, StorageError, collectStream } from "@platform/storage";

const SIGN_KEY = "a".repeat(64);

async function makeAdapter() {
  const dir = await mkdtemp(path.join(tmpdir(), "gutu-local-"));
  const adapter = new LocalStorageAdapter(
    {
      rootDir: dir,
      signingKey: SIGN_KEY,
      publicBaseUrl: "http://localhost:3333",
    },
    "tenant-abc",
  );
  return { adapter, dir };
}

describe("LocalStorageAdapter — put/get/head/delete", () => {
  let ctx: Awaited<ReturnType<typeof makeAdapter>>;
  beforeEach(async () => { ctx = await makeAdapter(); });
  afterEach(async () => { await rm(ctx.dir, { recursive: true, force: true }); });

  it("writes and reads back", async () => {
    const body = new TextEncoder().encode("hello world");
    const meta = await ctx.adapter.put("docs/hello.txt", body, {
      contentType: "text/plain",
      custom: { source: "test" },
    });
    expect(meta.size).toBe(11);
    expect(meta.contentType).toBe("text/plain");
    expect(meta.sha256).toBe(
      "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    );

    const { body: stream, metadata } = await ctx.adapter.get("docs/hello.txt");
    expect(metadata.etag).toBe(meta.etag);
    const bytes = await collectStream(stream);
    expect(new TextDecoder().decode(bytes)).toBe("hello world");
  });

  it("head returns ObjectNotFound for missing key", async () => {
    await expect(ctx.adapter.head("missing")).rejects.toThrow(ObjectNotFound);
  });

  it("delete is idempotent on missing keys", async () => {
    await ctx.adapter.delete("never-existed");
    // should not throw
  });

  it("refuses keys that try to escape", async () => {
    await expect(
      ctx.adapter.put("../escape", new Uint8Array([1])),
    ).rejects.toThrow(InvalidKey);
  });

  it("enforces ifNoneMatch=* to prevent overwrite", async () => {
    await ctx.adapter.put("x", new TextEncoder().encode("first"));
    await expect(
      ctx.adapter.put("x", new TextEncoder().encode("second"), {
        ifNoneMatch: "*",
      }),
    ).rejects.toThrow(StorageError);
  });

  it("enforces sha256 mismatch", async () => {
    await expect(
      ctx.adapter.put("x", new TextEncoder().encode("abc"), {
        sha256: "deadbeef".repeat(8),
      }),
    ).rejects.toThrow(/checksum/);
  });

  it("supports range reads", async () => {
    await ctx.adapter.put("r", new TextEncoder().encode("abcdefghij"));
    const { body } = await ctx.adapter.get("r", { range: { start: 2, end: 5 } });
    const bytes = await collectStream(body);
    expect(new TextDecoder().decode(bytes)).toBe("cdef");
  });
});

describe("LocalStorageAdapter — list", () => {
  let ctx: Awaited<ReturnType<typeof makeAdapter>>;
  beforeEach(async () => { ctx = await makeAdapter(); });
  afterEach(async () => { await rm(ctx.dir, { recursive: true, force: true }); });

  it("lists with prefix and excludes sidecar files", async () => {
    await ctx.adapter.put("docs/a.txt", new TextEncoder().encode("a"));
    await ctx.adapter.put("docs/b.txt", new TextEncoder().encode("b"));
    await ctx.adapter.put("images/c.png", new TextEncoder().encode("c"));
    const res = await ctx.adapter.list({ prefix: "docs/" });
    expect(res.objects.map((o) => o.key).sort()).toEqual([
      "docs/a.txt",
      "docs/b.txt",
    ]);
  });

  it("collapses with delimiter", async () => {
    await ctx.adapter.put("u/1/x", new TextEncoder().encode("x"));
    await ctx.adapter.put("u/2/x", new TextEncoder().encode("y"));
    const res = await ctx.adapter.list({ prefix: "u/", delimiter: "/" });
    expect(res.commonPrefixes.sort()).toEqual(["u/1/", "u/2/"]);
  });
});

describe("LocalStorageAdapter — copy / exists", () => {
  let ctx: Awaited<ReturnType<typeof makeAdapter>>;
  beforeEach(async () => { ctx = await makeAdapter(); });
  afterEach(async () => { await rm(ctx.dir, { recursive: true, force: true }); });

  it("copy reproduces metadata at destination", async () => {
    await ctx.adapter.put("src", new TextEncoder().encode("payload"), {
      contentType: "application/json",
    });
    const dst = await ctx.adapter.copy("src", "dst");
    expect(dst.key).toBe("dst");
    expect(dst.size).toBe(7);
    expect(dst.contentType).toBe("application/json");
    expect(await ctx.adapter.exists("dst")).toBe(true);
  });
});

describe("LocalStorageAdapter — presign", () => {
  let ctx: Awaited<ReturnType<typeof makeAdapter>>;
  beforeEach(async () => { ctx = await makeAdapter(); });
  afterEach(async () => { await rm(ctx.dir, { recursive: true, force: true }); });

  it("issues a presigned GET that verifies", async () => {
    const presigned = await ctx.adapter.presign("docs/hello.txt", {
      operation: "get",
      expiresInSec: 60,
    });
    expect(presigned.method).toBe("GET");
    const url = new URL(presigned.url);
    const sig = url.searchParams.get("sig");
    const exp = url.searchParams.get("exp");
    expect(sig).toBeTruthy();
    expect(exp).toBeTruthy();
    const verify = ctx.adapter.verifyPresign({
      op: "get",
      key: "docs/hello.txt",
      exp: exp!,
      sig: sig!,
    });
    expect(verify).toBeNull();
  });

  it("rejects expired presigned URL", async () => {
    const presigned = await ctx.adapter.presign("x", {
      operation: "get",
      expiresInSec: -1,
    });
    const url = new URL(presigned.url);
    const verify = ctx.adapter.verifyPresign({
      op: "get",
      key: "x",
      exp: url.searchParams.get("exp")!,
      sig: url.searchParams.get("sig")!,
    });
    expect(verify).toBe("expired");
  });

  it("rejects tampered signature", async () => {
    const presigned = await ctx.adapter.presign("x", {
      operation: "get",
      expiresInSec: 60,
    });
    const url = new URL(presigned.url);
    const verify = ctx.adapter.verifyPresign({
      op: "get",
      key: "x",
      exp: url.searchParams.get("exp")!,
      sig: "deadbeef".repeat(8),
    });
    expect(verify).toBe("bad signature");
  });

  it("refuses presigned DELETE", async () => {
    await expect(
      ctx.adapter.presign("x", { operation: "delete", expiresInSec: 60 }),
    ).rejects.toThrow(/unsupported|delete/i);
  });
});

describe("LocalStorageAdapter — multipart", () => {
  let ctx: Awaited<ReturnType<typeof makeAdapter>>;
  beforeEach(async () => { ctx = await makeAdapter(); });
  afterEach(async () => { await rm(ctx.dir, { recursive: true, force: true }); });

  it("uploads parts and completes", async () => {
    const handle = await ctx.adapter.multipartCreate("big.bin", {
      contentType: "application/octet-stream",
    });
    const p1 = await ctx.adapter.multipartPart(
      handle,
      1,
      new TextEncoder().encode("part-one-"),
    );
    const p2 = await ctx.adapter.multipartPart(
      handle,
      2,
      new TextEncoder().encode("part-two"),
    );
    const meta = await ctx.adapter.multipartComplete({
      handle,
      parts: [
        { partNumber: 1, etag: p1.etag, size: p1.size },
        { partNumber: 2, etag: p2.etag, size: p2.size },
      ],
    });
    expect(meta.size).toBe(17);
    const { body } = await ctx.adapter.get("big.bin");
    const bytes = await collectStream(body);
    expect(new TextDecoder().decode(bytes)).toBe("part-one-part-two");
  });

  it("abort cleans staging", async () => {
    const handle = await ctx.adapter.multipartCreate("tmp.bin");
    await ctx.adapter.multipartPart(handle, 1, new TextEncoder().encode("x"));
    await ctx.adapter.multipartAbort(handle);
    expect(await ctx.adapter.exists("tmp.bin")).toBe(false);
  });
});

describe("LocalStorageAdapter — healthcheck", () => {
  it("passes on a writable dir", async () => {
    const ctx = await makeAdapter();
    try {
      const h = await ctx.adapter.healthcheck();
      expect(h.ok).toBe(true);
      expect(h.latencyMs).toBeGreaterThanOrEqual(0);
    } finally {
      await rm(ctx.dir, { recursive: true, force: true });
    }
  });
});
