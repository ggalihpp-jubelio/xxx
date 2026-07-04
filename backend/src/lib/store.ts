import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Order } from "../types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Overridable so tests can point at a throwaway data directory instead of
// mutating the real orders.json.
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, "..", "..", "data");
const UNITS_PATH = path.join(DATA_DIR, "units.json");
const ORDERS_PATH = path.join(DATA_DIR, "orders.json");

// Chains every append onto the previous one so concurrent submits can't
// interleave their read-modify-write and corrupt orders.json.
let writeQueue: Promise<unknown> = Promise.resolve();

export async function readUnits(): Promise<string[]> {
  const raw = await readFile(UNITS_PATH, "utf8");
  const parsed = JSON.parse(raw) as { units: string[] };
  return parsed.units;
}

export async function readOrders(): Promise<Order[]> {
  const raw = await readFile(ORDERS_PATH, "utf8");
  const parsed = JSON.parse(raw) as { orders: Order[] };
  return parsed.orders;
}

export async function appendOrder(order: Order): Promise<void> {
  const task = writeQueue.then(async () => {
    const orders = await readOrders();
    orders.push(order);
    await writeFile(ORDERS_PATH, JSON.stringify({ orders }, null, 2) + "\n", "utf8");
  });
  writeQueue = task.catch(() => {});
  await task;
}
