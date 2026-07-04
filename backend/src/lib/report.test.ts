import { describe, expect, it } from "vitest";
import { buildReport } from "./report.js";
import type { Order } from "../types.js";

const orders: Order[] = [
  {
    id: "ord_1",
    unit: "GC01",
    pic: "Budi",
    createdAt: "2026-07-05T09:12:00Z",
    jerseys: [
      { size: "L", name: "SUSILO", number: "20" },
      { size: "XL", name: "", number: "" },
    ],
    unitPrice: 100000,
    total: 200000,
  },
  {
    id: "ord_2",
    unit: "GB03",
    pic: "",
    createdAt: "2026-07-05T09:20:00Z",
    jerseys: [{ size: "M", name: "RUDI", number: "" }],
    unitPrice: 100000,
    total: 100000,
  },
];

describe("buildReport", () => {
  it("groups by unit, sorted, with per-jersey detail and totals", () => {
    const report = buildReport(orders);
    expect(report).toContain("== GB03 (PIC: -) ==");
    expect(report).toContain("== GC01 (PIC: Budi) ==");
    expect(report).toContain("SUSILO / 20");
    expect(report).toContain("(polos)");
    expect(report).toContain("RUDI (tanpa nomor)");
    expect(report).toContain("Total jersey : 3");
    expect(report).toContain("Total nilai  : Rp300.000");
    expect(report).toContain("Rekap ukuran : S:0 M:1 L:1 XL:1 2XL:0 3XL:0 4XL:0 5XL:0");
  });

  it("orders units alphabetically regardless of submission order", () => {
    const report = buildReport(orders);
    expect(report.indexOf("GB03")).toBeLessThan(report.indexOf("GC01"));
  });
});
