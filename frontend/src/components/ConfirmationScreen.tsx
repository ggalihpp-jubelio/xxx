import type { Confirmation } from "../hooks/usePreorderForm";
import { money } from "../hooks/usePreorderForm";

interface ConfirmationScreenProps {
  confirmation: Confirmation;
  onReset: () => void;
}

function jerseyDetail(status: string, name: string, number: string): string {
  if (status === "Polos") return "Tanpa nama & nomor";
  if (name && number) return `${name} · ${number}`;
  if (name) return name;
  return `No. ${number}`;
}

export function ConfirmationScreen({ confirmation, onReset }: ConfirmationScreenProps) {
  return (
    <div style={{ padding: "32px 20px 40px", display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12, paddingTop: 12 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "var(--radius-full)",
            background: "var(--surface-success)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--green-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, letterSpacing: "-0.5px" }}>Pesanan terkirim!</span>
        <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.45, maxWidth: 300 }}>
          Pesanan jersey untuk unit <b>{confirmation.unit}</b> sudah kami terima. Simpan ringkasan di bawah.
        </span>
      </div>

      <div style={{ border: "1px solid var(--border-default)", borderRadius: "var(--radius-16)", overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "14px 16px",
            background: "var(--surface-secondary)",
            borderBottom: "1px solid var(--border-default)",
          }}
        >
          <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>Unit {confirmation.unit}</span>
          <span style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>{confirmation.date}</span>
        </div>
        {confirmation.jerseys.map((cj) => (
          <div
            key={cj.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              padding: "13px 16px",
              borderBottom: "1px solid var(--border-default)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 3, lineHeight: 1.25 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>
                Jersey {cj.label} · Ukuran {cj.size}
              </span>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{jerseyDetail(cj.status, cj.name, cj.number)}</span>
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}>{money(cj.price)}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "14px 16px" }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, letterSpacing: "-0.5px" }}>{money(confirmation.total)}</span>
        </div>
      </div>

      <button
        onClick={onReset}
        style={{
          width: "100%",
          background: "var(--brand-primary)",
          color: "#fff",
          border: "1px solid transparent",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: 16,
          padding: 14,
          borderRadius: "var(--radius-12)",
          cursor: "pointer",
        }}
      >
        Buat pesanan lain
      </button>
    </div>
  );
}
