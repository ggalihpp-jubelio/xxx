import type { CSSProperties } from "react";

// Ported from the DC design's renderVals(): name/number are CSS-overlaid on
// the back (right) half of the jersey preview using container-query (cqw)
// units so they scale with the preview width. Long names wrap to a max of 2
// lines and shrink; when a wrapped name and a number are both present, the
// number is pushed lower to avoid overlap.
const baseText: CSSProperties = {
  position: "absolute",
  textAlign: "center",
  color: "#fff",
  fontFamily: "'Oswald', sans-serif",
  fontWeight: 700,
  textShadow: "0 2px 6px rgba(0,0,0,0.28)",
  pointerEvents: "none",
  left: "58.5%",
  width: "29%",
};

export function computeOverlayStyles(name: string, number: string): { nameStyle: CSSProperties; numberStyle: CSSProperties } {
  const hasName = !!name.trim();
  const hasNumber = !!number.trim();
  const both = hasName && hasNumber;
  const nlen = name.trim().length;
  const nameBase = both ? 4.3 : 5.6;
  const nameFs = nlen <= 15 ? nameBase : Math.max(nameBase * 0.8, (nameBase * 15) / nlen);

  const nameStyle: CSSProperties = {
    ...baseText,
    top: both ? "16%" : "16.5%",
    fontSize: nameFs.toFixed(2) + "cqw",
    letterSpacing: nlen > 9 ? "0.02em" : "0.06em",
    lineHeight: 1.02,
    whiteSpace: "normal",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  };

  const nameWraps = both && nlen > 10;
  const numberStyle: CSSProperties = {
    ...baseText,
    top: both ? (nameWraps ? "25%" : "20.5%") : "18.5%",
    fontSize: both ? "12cqw" : "13.5cqw",
    lineHeight: 1,
  };

  return { nameStyle, numberStyle };
}
