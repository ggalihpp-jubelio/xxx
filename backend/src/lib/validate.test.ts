import { describe, expect, it } from "vitest";
import { validateOrderInput, cleanName, cleanNumber } from "./validate.js";

const KNOWN_UNITS = ["GA01", "GC01"];

describe("cleanNumber", () => {
  it("strips non-digits and caps at 2 chars", () => {
    expect(cleanNumber("2a0b")).toBe("20");
    expect(cleanNumber("123")).toBe("12");
    expect(cleanNumber(undefined)).toBe("");
  });
});

describe("cleanName", () => {
  it("trims, uppercases, and caps at 20 chars", () => {
    expect(cleanName("  susilo  ")).toBe("SUSILO");
    expect(cleanName("a".repeat(30))).toBe("A".repeat(20));
  });
});

describe("validateOrderInput", () => {
  it("accepts a valid order with name+number", () => {
    const result = validateOrderInput(
      { unit: "gc01", pic: "Budi", jerseys: [{ size: "l", name: "susilo", number: "20" }] },
      KNOWN_UNITS
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toEqual({
        unit: "GC01",
        pic: "Budi",
        jerseys: [{ size: "L", name: "SUSILO", number: "20" }],
      });
    }
  });

  it("allows number-only personalization (no name)", () => {
    const result = validateOrderInput({ unit: "GA01", jerseys: [{ size: "M", number: "7" }] }, KNOWN_UNITS);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.jerseys[0]).toEqual({ size: "M", name: "", number: "7" });
  });

  it("rejects an unknown unit", () => {
    const result = validateOrderInput({ unit: "ZZ99", jerseys: [{ size: "M" }] }, KNOWN_UNITS);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.some((e) => e.field === "unit")).toBe(true);
  });

  it("rejects an empty jersey list", () => {
    const result = validateOrderInput({ unit: "GA01", jerseys: [] }, KNOWN_UNITS);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.some((e) => e.field === "jerseys")).toBe(true);
  });

  it("rejects a missing/invalid size", () => {
    const result = validateOrderInput({ unit: "GA01", jerseys: [{ size: "" }, { size: "XXXL" }] }, KNOWN_UNITS);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors).toHaveLength(2);
  });
});
