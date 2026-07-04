import { money } from "../hooks/usePreorderForm";

interface OrderSummaryProps {
  qty: number;
  unitPrice: number;
}

export function OrderSummary({ qty, unitPrice }: OrderSummaryProps) {
  const total = qty * unitPrice;
  return (
    <div
      style={{
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-16)",
        background: "var(--surface-secondary)",
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "var(--font-display)" }}>Ringkasan pesanan</span>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-secondary)" }}>
        <span>
          {qty} jersey × {money(unitPrice)}
        </span>
        <span>{money(total)}</span>
      </div>
      <div style={{ height: 1, background: "var(--border-default)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, letterSpacing: "-0.5px" }}>{money(total)}</span>
      </div>
    </div>
  );
}
