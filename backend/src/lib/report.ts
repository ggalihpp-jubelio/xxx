import { SIZES, type Order } from "../types.js";

function formatMoney(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

function formatDate(d: Date): string {
  return d.toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function jerseyDetail(name: string, number: string): string {
  const hasName = !!name;
  const hasNumber = !!number;
  if (!hasName && !hasNumber) return "(polos)";
  if (hasName && hasNumber) return `${name} / ${number}`;
  if (hasName) return `${name} (tanpa nomor)`;
  return `No. ${number}`;
}

export function buildReport(orders: Order[]): string {
  const lines: string[] = [];
  lines.push("LAPORAN PREORDER JERSEY — AMETHYST 01");
  lines.push(`Digenerate: ${formatDate(new Date())}`);
  lines.push("");

  const byUnit = new Map<string, Order[]>();
  for (const o of orders) {
    const list = byUnit.get(o.unit) ?? [];
    list.push(o);
    byUnit.set(o.unit, list);
  }

  const sizeTally: Record<string, number> = Object.fromEntries(SIZES.map((s) => [s, 0]));
  let totalJerseys = 0;
  let totalValue = 0;

  for (const unit of [...byUnit.keys()].sort()) {
    const unitOrders = byUnit.get(unit)!;
    const picOrder = unitOrders.find((o) => o.pic);
    lines.push(`== ${unit} (PIC: ${picOrder?.pic || "-"}) ==`);
    let idx = 1;
    for (const order of unitOrders) {
      for (const j of order.jerseys) {
        lines.push(`${idx}. ${j.size.padEnd(4)} - ${jerseyDetail(j.name, j.number)}`);
        idx++;
        totalJerseys++;
        totalValue += order.unitPrice;
        sizeTally[j.size] = (sizeTally[j.size] ?? 0) + 1;
      }
    }
    lines.push("");
  }

  lines.push("RINGKASAN");
  lines.push(`Total jersey : ${totalJerseys}`);
  lines.push(`Total nilai  : ${formatMoney(totalValue)}`);
  lines.push("");
  lines.push("Rekap ukuran : " + SIZES.map((s) => `${s}:${sizeTally[s]}`).join(" "));

  return lines.join("\n") + "\n";
}
