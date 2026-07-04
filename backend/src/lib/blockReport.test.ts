import { describe, expect, it } from "vitest";
import { buildBlockReport } from "./blockReport.js";
import type { Order } from "../types.js";

const orders: Order[] = [
  {
    id: "ord_1",
    unit: "GA02",
    pic: "",
    createdAt: "2026-07-04T20:32:02.341Z",
    jerseys: [
      { size: "XL", name: "SUSILO", number: "20" },
      { size: "4XL", name: "", number: "" },
    ],
    unitPrice: 100000,
    total: 200000,
  },
  {
    id: "ord_2",
    unit: "GB03",
    pic: "Rudi",
    createdAt: "2026-07-04T20:40:00.000Z",
    jerseys: [{ size: "M", name: "", number: "7" }],
    unitPrice: 100000,
    total: 100000,
  },
];

describe("buildBlockReport", () => {
  it("groups by block with numbered lines and tidak_pakai for empty fields", () => {
    const report = buildBlockReport(orders);
    expect(report).toContain("GA02\n1. XL - SUSILO - 20\n2. 4XL - tidak_pakai - tidak_pakai");
    expect(report).toContain("GB03\n1. M - tidak_pakai - 7");
  });

  it("sorts blocks alphabetically", () => {
    const report = buildBlockReport(orders);
    expect(report.indexOf("GA02")).toBeLessThan(report.indexOf("GB03"));
  });

  it("appends a ringkasan section with total and non-zero size tally", () => {
    const report = buildBlockReport(orders);
    expect(report).toContain("--- ringkasan");
    expect(report).toContain("Total jersery: 3");
    expect(report).toContain("- XL: 1");
    expect(report).toContain("- 4XL: 1");
    expect(report).toContain("- M: 1");
    expect(report).not.toContain("- S:");
  });

  it("handles no orders", () => {
    const report = buildBlockReport([]);
    expect(report).toBe("--- ringkasan\nTotal jersery: 0\n");
  });
});
