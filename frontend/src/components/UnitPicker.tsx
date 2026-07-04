interface UnitPickerProps {
  unitsError: string | null;
  unitQuery: string;
  onUnitQuery: (value: string) => void;
  unitOpen: boolean;
  onOpenDropdown: () => void;
  filteredUnits: string[];
  selectedUnit: string;
  onSelect: (code: string) => void;
  onClear: () => void;
}

export function UnitPicker({
  unitsError,
  unitQuery,
  onUnitQuery,
  unitOpen,
  onOpenDropdown,
  filteredUnits,
  selectedUnit,
  onSelect,
  onClear,
}: UnitPickerProps) {
  if (selectedUnit) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "14px 16px",
          border: "1px solid var(--brand-primary)",
          background: "var(--brand-primary-subtle)",
          borderRadius: "var(--radius-12)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
          <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 500 }}>Unit terpilih</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, letterSpacing: "-0.5px" }}>
            {selectedUnit}
          </span>
        </div>
        <button
          onClick={onClear}
          style={{
            border: "1px solid var(--brand-primary-border)",
            background: "#fff",
            color: "var(--brand-primary-border)",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: 14,
            padding: "8px 14px",
            borderRadius: "var(--radius-10)",
            cursor: "pointer",
          }}
        >
          Ubah
        </button>
      </div>
    );
  }

  if (unitsError) {
    return (
      <div style={{ fontSize: 13, color: "#d92d20", padding: "10px 0" }}>
        {unitsError} Coba muat ulang halaman.
      </div>
    );
  }

  return (
    <>
      <div style={{ position: "relative" }}>
        <input
          value={unitQuery}
          onInput={(e) => onUnitQuery(e.currentTarget.value)}
          onFocus={onOpenDropdown}
          placeholder="Cari unit… (mis. GC01)"
          autoComplete="off"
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
        {unitOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: 0,
              right: 0,
              zIndex: 30,
              background: "#fff",
              border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-12)",
              boxShadow: "var(--shadow-subtle)",
              maxHeight: 230,
              overflowY: "auto",
              padding: 6,
            }}
          >
            {filteredUnits.map((code) => (
              <button
                key={code}
                onClick={() => onSelect(code)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  fontFamily: "var(--font-body)",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "var(--text-primary)",
                  padding: "10px 12px",
                  borderRadius: "var(--radius-8)",
                  cursor: "pointer",
                }}
              >
                {code}
              </button>
            ))}
            {filteredUnits.length === 0 && (
              <div style={{ padding: 12, fontSize: 14, color: "var(--text-muted)" }}>Unit tidak ditemukan</div>
            )}
          </div>
        )}
      </div>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Ketik kode blok lalu pilih dari daftar.</span>
    </>
  );
}
