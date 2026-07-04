import { SIZES, type Order } from "../types.js";

const EMPTY = "tidak_pakai";

function jerseyLine(idx: number, size: string, name: string, number: string): string {
  const n = name.trim() ? name.trim() : EMPTY;
  const num = number.trim() ? number.trim() : EMPTY;
  return `${idx}. ${size} - ${n} - ${num}`;
}

export function buildBlockReport(orders: Order[]): string {
  const byUnit = new Map<string, Order[]>();
  for (const order of orders) {
    const list = byUnit.get(order.unit) ?? [];
    list.push(order);
    byUnit.set(order.unit, list);
  }

  const sizeTally: Record<string, number> = Object.fromEntries(SIZES.map((s) => [s, 0]));
  let totalJerseys = 0;
  const lines: string[] = [];

  for (const unit of [...byUnit.keys()].sort()) {
    lines.push(unit);
    let idx = 1;
    for (const order of byUnit.get(unit)!) {
      for (const j of order.jerseys) {
        lines.push(jerseyLine(idx, j.size, j.name, j.number));
        idx++;
        totalJerseys++;
        sizeTally[j.size] = (sizeTally[j.size] ?? 0) + 1;
      }
    }
    lines.push("");
  }

  lines.push("--- ringkasan");
  lines.push(`Total jersery: ${totalJerseys}`);
  for (const size of SIZES) {
    if (sizeTally[size] > 0) lines.push(`- ${size}: ${sizeTally[size]}`);
  }

  return lines.join("\n") + "\n";
}
