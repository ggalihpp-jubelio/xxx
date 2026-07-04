import { usePreorderForm, money } from "./hooks/usePreorderForm";
import { UnitPicker } from "./components/UnitPicker";
import { JerseyCard } from "./components/JerseyCard";
import { OrderSummary } from "./components/OrderSummary";
import { ConfirmationScreen } from "./components/ConfirmationScreen";
import type { Size } from "./types";

export default function App() {
  const form = usePreorderForm();

  const hasUnit = !!form.selectedUnit;
  const hasExisting = form.existingCount > 0;

  return (
    <div
      style={{
        minHeight: "100%",
        background: "#eef0f4",
        display: "flex",
        justifyContent: "center",
        fontFamily: "var(--font-body)",
        color: "var(--text-primary)",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          background: "var(--surface-page)",
          minHeight: "100vh",
          boxShadow: "var(--shadow-subtle)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 20,
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "saturate(1.1)",
            borderBottom: "1px solid var(--border-default)",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "var(--radius-10)",
              background: "var(--brand-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "-1px",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, letterSpacing: "-0.4px" }}>Preorder Jersey</span>
            <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>Amethyst 01 · DVHN Sport</span>
          </div>
        </div>

        {!form.submitted && (
          <>
            <div style={{ padding: "20px 20px 120px", display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Step 1: Unit */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "var(--radius-full)",
                      background: "var(--brand-primary)",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    1
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>Pilih unit rumah kamu</span>
                </div>

                <UnitPicker
                  unitsError={form.unitsError}
                  unitQuery={form.unitQuery}
                  onUnitQuery={form.setUnitQuery}
                  unitOpen={form.unitOpen && !form.selectedUnit}
                  onOpenDropdown={() => form.setUnitOpen(true)}
                  filteredUnits={form.filteredUnits}
                  selectedUnit={form.selectedUnit}
                  onSelect={form.selectUnit}
                  onClear={form.clearUnit}
                />
              </div>

              {hasUnit && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {/* Existing-orders banner */}
                  {!form.existingLoading && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        padding: "12px 14px",
                        borderRadius: "var(--radius-12)",
                        border: `1px solid ${hasExisting ? "var(--border-default)" : "var(--green-500)"}`,
                        background: hasExisting ? "var(--surface-secondary)" : "var(--surface-success)",
                        color: hasExisting ? "var(--text-secondary)" : "var(--text-success)",
                      }}
                    >
                      <span style={{ fontSize: 18, lineHeight: 1 }}>{hasExisting ? "📦" : "✨"}</span>
                      <span style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>
                        {hasExisting
                          ? `Unit ${form.selectedUnit} sudah punya ${form.existingCount} jersey terdaftar. Kamu bisa menambah jersey baru di bawah.`
                          : "Belum ada pesanan untuk unit ini — ini pesanan pertama."}
                      </span>
                    </div>
                  )}

                  {/* PIC name */}
                  <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>
                      Nama PIC <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>(opsional)</span>
                    </span>
                    <input
                      value={form.picName}
                      onInput={(e) => form.setPicName(e.currentTarget.value)}
                      placeholder="Penanggung jawab pesanan"
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        fontFamily: "var(--font-body)",
                        fontSize: 16,
                        padding: "12px 14px",
                        borderRadius: "var(--radius-10)",
                        border: "1px solid var(--border-default)",
                        background: "#fff",
                        color: "var(--text-primary)",
                        outline: "none",
                      }}
                    />
                  </label>

                  {/* Step 2 header */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "var(--radius-full)",
                        background: "var(--brand-primary)",
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      2
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>Detail jersey</span>
                  </div>

                  {/* Design reference */}
                  <div style={{ border: "1px solid var(--border-default)", borderRadius: "var(--radius-16)", overflow: "hidden" }}>
                    <img
                      src="/uploads/jersey_name_number.jpeg"
                      alt="Contoh desain jersey Amethyst 01"
                      style={{ display: "block", width: "100%", height: "auto" }}
                    />
                    <div
                      style={{
                        padding: "10px 14px",
                        fontSize: 12,
                        color: "var(--text-secondary)",
                        background: "var(--surface-secondary)",
                        borderTop: "1px solid var(--border-default)",
                        lineHeight: 1.4,
                      }}
                    >
                      Beginilah tampilan desain jersey <b>Amethyst 01</b>. Nama &amp; nomor punggung mengikuti pesananmu.
                    </div>
                  </div>

                  {/* Jersey lines */}
                  {form.jerseys.map((jersey, idx) => (
                    <JerseyCard
                      key={jersey.id}
                      jersey={jersey}
                      index={idx}
                      canRemove={form.jerseys.length > 1}
                      onRemove={() => form.removeJersey(jersey.id)}
                      onSetSize={(size: Size) => form.setSize(jersey.id, size)}
                      onSetName={(v) => form.setName(jersey.id, v)}
                      onSetNumber={(v) => form.setNumber(jersey.id, v)}
                    />
                  ))}

                  <button
                    onClick={form.addJersey}
                    style={{
                      width: "100%",
                      border: "1px dashed var(--brand-primary-border)",
                      background: "var(--brand-primary-subtle)",
                      color: "var(--brand-primary)",
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: 15,
                      padding: 14,
                      borderRadius: "var(--radius-12)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Tambah jersey
                  </button>

                  <OrderSummary qty={form.qty} unitPrice={form.unitPrice} />
                </div>
              )}
            </div>

            {hasUnit && (
              <div
                style={{
                  position: "sticky",
                  bottom: 0,
                  zIndex: 20,
                  background: "rgba(255,255,255,0.94)",
                  borderTop: "1px solid var(--border-default)",
                  padding: "14px 20px calc(14px + env(safe-area-inset-bottom))",
                }}
              >
                {form.triedSubmit && !form.canSubmit && (
                  <div style={{ fontSize: 12, color: "#d92d20", marginBottom: 8, fontWeight: 500 }}>
                    Pilih ukuran untuk setiap jersey dulu.
                  </div>
                )}
                {form.submitError && (
                  <div style={{ fontSize: 12, color: "#d92d20", marginBottom: 8, fontWeight: 500 }}>{form.submitError}</div>
                )}
                <button
                  onClick={form.submit}
                  disabled={form.submitting}
                  style={{
                    width: "100%",
                    border: "1px solid transparent",
                    background: form.canSubmit ? "var(--brand-primary)" : "var(--gray-400)",
                    color: "#fff",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: 16,
                    padding: 14,
                    borderRadius: "var(--radius-12)",
                    cursor: form.submitting ? "default" : "pointer",
                    opacity: form.canSubmit ? 1 : 0.85,
                    transition: "background 0.15s ease",
                  }}
                >
                  {form.submitting ? "Mengirim…" : `Kirim pesanan · ${money(form.qty * form.unitPrice)}`}
                </button>
              </div>
            )}
          </>
        )}

        {form.submitted && form.confirmation && <ConfirmationScreen confirmation={form.confirmation} onReset={form.resetForm} />}
      </div>
    </div>
  );
}
