import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import request from "supertest";
import type { Express } from "express";

let dataDir: string;
let app: Express;

beforeEach(async () => {
  dataDir = await mkdtemp(path.join(tmpdir(), "jersey-test-"));
  await writeFile(path.join(dataDir, "units.json"), JSON.stringify({ units: ["GA01", "GC01"] }));
  await writeFile(path.join(dataDir, "orders.json"), JSON.stringify({ orders: [] }));
  process.env.DATA_DIR = dataDir;
  process.env.ADMIN_USER = "admin";
  process.env.ADMIN_PASS = "secret";

  // Reset the module registry so app.js (and its store.js dependency) is
  // re-evaluated against the freshly-set DATA_DIR env var.
  vi.resetModules();
  const { createApp } = await import("./app.js");
  app = createApp();
});

afterEach(async () => {
  delete process.env.DATA_DIR;
  await rm(dataDir, { recursive: true, force: true });
});

describe("GET /api/units", () => {
  it("returns the seeded unit list", async () => {
    const res = await request(app).get("/api/units");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ units: ["GA01", "GC01"] });
  });
});

describe("POST /api/orders", () => {
  it("persists a valid order and computes total server-side", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send({ unit: "gc01", pic: "Budi", jerseys: [{ size: "l", name: "susilo", number: "20" }] });
    expect(res.status).toBe(201);
    expect(res.body.unit).toBe("GC01");
    expect(res.body.total).toBe(100000);
    expect(res.body.jerseys[0]).toEqual({ size: "L", name: "SUSILO", number: "20" });

    const list = await request(app).get("/api/orders?unit=GC01");
    expect(list.body.count).toBe(1);
  });

  it("rejects an order for an unknown unit", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send({ unit: "ZZ99", jerseys: [{ size: "M" }] });
    expect(res.status).toBe(400);
  });
});

describe("GET /api/admin/report", () => {
  it("refuses without credentials", async () => {
    const res = await request(app).get("/api/admin/report");
    expect(res.status).toBe(401);
  });

  it("returns a plaintext report with valid credentials", async () => {
    await request(app)
      .post("/api/orders")
      .send({ unit: "GA01", jerseys: [{ size: "S" }] });
    const res = await request(app).get("/api/admin/report").auth("admin", "secret");
    expect(res.status).toBe(200);
    expect(res.text).toContain("LAPORAN PREORDER JERSEY");
    expect(res.text).toContain("GA01");
  });
});
