import { describe, expect, it } from "vitest";
import { computeOverlayStyles } from "./overlayStyle";

describe("computeOverlayStyles", () => {
  it("centers name alone lower than when paired with a number", () => {
    const nameOnly = computeOverlayStyles("SUSILO", "");
    const both = computeOverlayStyles("SUSILO", "20");
    expect(nameOnly.nameStyle.top).toBe("16.5%");
    expect(both.nameStyle.top).toBe("16%");
  });

  it("shrinks font size for long names", () => {
    const short = computeOverlayStyles("BUDI", "");
    const long = computeOverlayStyles("BUDIMANSYAHPUTRA", "");
    expect(parseFloat(long.nameStyle.fontSize as string)).toBeLessThan(parseFloat(short.nameStyle.fontSize as string));
  });

  it("pushes the number down when a long wrapped name is also present", () => {
    const shortNameBoth = computeOverlayStyles("BUDI", "7");
    const longNameBoth = computeOverlayStyles("BUDIMANSYAHPUTRA", "7");
    expect(shortNameBoth.numberStyle.top).toBe("20.5%");
    expect(longNameBoth.numberStyle.top).toBe("25%");
  });

  it("uses a larger number-only font size when there is no name", () => {
    const numberOnly = computeOverlayStyles("", "7");
    expect(numberOnly.numberStyle.fontSize).toBe("13.5cqw");
  });
});
