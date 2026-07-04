export async function fetchUnits(): Promise<string[]> {
  const res = await fetch("/api/units");
  if (!res.ok) throw new Error("Gagal memuat daftar unit.");
  const data = await res.json();
  return data.units as string[];
}

export async function fetchOrderCount(unit: string): Promise<number> {
  const res = await fetch(`/api/orders?unit=${encodeURIComponent(unit)}`);
  if (!res.ok) throw new Error("Gagal memuat data pesanan.");
  const data = await res.json();
  return data.count as number;
}

export interface SubmitOrderPayload {
  unit: string;
  pic: string;
  jerseys: { size: string; name: string; number: string }[];
}

interface SubmitOrderErrorBody {
  errors?: { field: string; message: string }[];
}

export async function submitOrder(payload: SubmitOrderPayload): Promise<void> {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body: SubmitOrderErrorBody = await res.json().catch(() => ({}));
    const message = body.errors?.map((e) => e.message).join(" ");
    throw new Error(message || "Gagal mengirim pesanan.");
  }
}
