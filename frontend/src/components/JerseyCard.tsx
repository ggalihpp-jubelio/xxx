import type { JerseyLine, Size } from "../types";
import { SIZES } from "../types";
import { statusOf } from "../hooks/usePreorderForm";
import { computeOverlayStyles } from "../lib/overlayStyle";

interface JerseyCardProps {
  jersey: JerseyLine;
  index: number;
  canRemove: boolean;
  onRemove: () => void;
  onSetSize: (size: Size) => void;
  onSetName: (value: string) => void;
  onSetNumber: (value: string) => void;
}

export function JerseyCard({ jersey, index, canRemove, onRemove, onSetSize, onSetName, onSetNumber }: JerseyCardProps) {
  const status = statusOf(jersey);
  const hasName = !!jersey.name.trim();
  const hasNumber = !!jersey.number.trim();
  const { nameStyle, numberStyle } = computeOverlayStyles(jersey.name, jersey.number);

  return (
    <div style={{ border: "1px solid var(--border-default)", borderRadius: "var(--radius-16)", background: "#fff", overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          borderBottom: "1px solid var(--border-default)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Jersey #{index + 1}</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: "var(--radius-6)",
              background: status === "Polos" ? "var(--surface-neutral-badge)" : "var(--brand-primary-subtle)",
              color: status === "Polos" ? "var(--text-neutral-badge)" : "var(--brand-primary)",
            }}
          >
            {status}
          </span>
        </div>
        {canRemove && (
          <button
            onClick={onRemove}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-muted)",
              fontFamily: "var(--font-body)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              padding: 4,
            }}
          >
            Hapus
          </button>
        )}
      </div>

      <div style={{ padding: "14px 14px 12px" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            containerType: "inline-size",
            borderRadius: "var(--radius-12)",
            overflow: "hidden",
            background: "#e9ebf0",
          }}
        >
          <img src="/uploads/jersey_blank.jpeg" alt="Jersey preview" style={{ display: "block", width: "100%", height: "auto" }} />
          {hasName && <div style={nameStyle}>{jersey.name.toUpperCase()}</div>}
          {hasNumber && <div style={numberStyle}>{jersey.number}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 4px 5px", fontSize: 11, color: "var(--text-muted)", fontWeight: 600 }}>
          <span>Depan</span>
          <span>Belakang</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 6, padding: "0 2px", fontSize: 11, color: "var(--text-muted)", fontWeight: 500, lineHeight: 1.4 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <span>Pratinjau posisi nama &amp; nomor — hanya sebagai gambaran, bukan hasil cetak final.</span>
        </div>
      </div>

      <div style={{ padding: "8px 14px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>
            Ukuran <span style={{ color: "#d92d20" }}>*</span>
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {SIZES.map((sz) => {
              const selected = jersey.size === sz;
              return (
                <button
                  key={sz}
                  onClick={() => onSetSize(sz)}
                  style={{
                    minWidth: 44,
                    padding: "9px 6px",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                    fontSize: 14,
                    fontWeight: 600,
                    borderRadius: "var(--radius-8)",
                    border: selected ? "1px solid var(--brand-primary)" : "1px solid var(--border-default)",
                    background: selected ? "var(--brand-primary)" : "#fff",
                    color: selected ? "#fff" : "var(--text-primary)",
                    transition: "all 0.12s ease",
                  }}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <label style={{ display: "flex", flexDirection: "column", gap: 6, flex: "1 1 60%" }}>
            <span style={{ fontSize: 12, fontWeight: 600 }}>
              Nama punggung <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>(opsional)</span>
            </span>
            <input
              value={jersey.name}
              onInput={(e) => onSetName(e.currentTarget.value)}
              maxLength={20}
              placeholder="Nama"
              style={{
                width: "100%",
                boxSizing: "border-box",
                fontFamily: "var(--font-body)",
                fontSize: 16,
                textTransform: "uppercase",
                padding: "10px 12px",
                borderRadius: "var(--radius-10)",
                border: "1px solid var(--border-default)",
                background: "#fff",
                outline: "none",
              }}
            />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 6, flex: "1 1 40%" }}>
            <span style={{ fontSize: 12, fontWeight: 600 }}>
              Nomor <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>(ops.)</span>
            </span>
            <input
              value={jersey.number}
              onInput={(e) => onSetNumber(e.currentTarget.value)}
              inputMode="numeric"
              maxLength={2}
              placeholder="00"
              style={{
                width: "100%",
                boxSizing: "border-box",
                fontFamily: "var(--font-body)",
                fontSize: 16,
                padding: "10px 12px",
                borderRadius: "var(--radius-10)",
                border: "1px solid var(--border-default)",
                background: "#fff",
                outline: "none",
              }}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
