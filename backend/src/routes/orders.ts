import { Router } from "express";
import { appendOrder, readOrders, readUnits } from "../lib/store.js";
import { validateOrderInput } from "../lib/validate.js";
import { UNIT_PRICE } from "../lib/config.js";
import type { Order } from "../types.js";

export const ordersRouter = Router();

ordersRouter.get("/", async (req, res) => {
  const unit = typeof req.query.unit === "string" ? req.query.unit.trim().toUpperCase() : "";
  const orders = await readOrders();
  const matching = unit ? orders.filter((o) => o.unit === unit) : orders;
  const count = matching.reduce((sum, o) => sum + o.jerseys.length, 0);
  res.json({ count, orders: matching });
});

ordersRouter.post("/", async (req, res) => {
  const units = await readUnits();
  const result = validateOrderInput(req.body ?? {}, units);
  if (!result.ok) {
    res.status(400).json({ errors: result.errors });
    return;
  }

  const order: Order = {
    id: "ord_" + Date.now(),
    unit: result.value.unit,
    pic: result.value.pic,
    createdAt: new Date().toISOString(),
    jerseys: result.value.jerseys,
    unitPrice: UNIT_PRICE,
    total: result.value.jerseys.length * UNIT_PRICE,
  };
  await appendOrder(order);
  res.status(201).json(order);
});
