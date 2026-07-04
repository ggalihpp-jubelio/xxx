import { SIZES, type JerseyLine, type OrderInput, type Size } from "../types.js";

export interface ValidationError {
  field: string;
  message: string;
}

export function cleanNumber(raw: string | undefined): string {
  return (raw ?? "").replace(/\D/g, "").slice(0, 2);
}

export function cleanName(raw: string | undefined): string {
  return (raw ?? "").trim().toUpperCase().slice(0, 20);
}

export type ValidatedOrder = { unit: string; pic: string; jerseys: JerseyLine[] };

export function validateOrderInput(
  input: Partial<OrderInput>,
  knownUnits: string[]
): { ok: true; value: ValidatedOrder } | { ok: false; errors: ValidationError[] } {
  const errors: ValidationError[] = [];

  const unit = typeof input.unit === "string" ? input.unit.trim().toUpperCase() : "";
  if (!unit || !knownUnits.includes(unit)) {
    errors.push({ field: "unit", message: "Unit tidak dikenali." });
  }

  const pic = typeof input.pic === "string" ? input.pic.trim() : "";

  const rawJerseys = Array.isArray(input.jerseys) ? input.jerseys : [];
  if (rawJerseys.length === 0) {
    errors.push({ field: "jerseys", message: "Minimal harus ada 1 jersey." });
  }

  const jerseys: JerseyLine[] = [];
  rawJerseys.forEach((j, i) => {
    const size = typeof j?.size === "string" ? j.size.toUpperCase() : "";
    if (!SIZES.includes(size as Size)) {
      errors.push({ field: `jerseys[${i}].size`, message: `Ukuran jersey #${i + 1} wajib diisi dan valid.` });
      return;
    }
    const number = cleanNumber(j?.number);
    if (number !== "" && (Number(number) < 0 || Number(number) > 99)) {
      errors.push({ field: `jerseys[${i}].number`, message: `Nomor jersey #${i + 1} harus 0-99.` });
      return;
    }
    jerseys.push({ size: size as Size, name: cleanName(j?.name), number });
  });

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, value: { unit, pic, jerseys } };
}
