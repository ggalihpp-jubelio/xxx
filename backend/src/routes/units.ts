import { Router } from "express";
import { readUnits } from "../lib/store.js";

export const unitsRouter = Router();

unitsRouter.get("/", async (_req, res) => {
  const units = await readUnits();
  res.json({ units });
});
