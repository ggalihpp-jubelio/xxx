import { Router, type Request } from "express";
import { readOrders } from "../lib/store.js";
import { buildReport } from "../lib/report.js";

export const adminRouter = Router();

function checkBasicAuth(req: Request): boolean {
  const expectedUser = process.env.ADMIN_USER;
  const expectedPass = process.env.ADMIN_PASS;
  if (!expectedUser || !expectedPass) return false; // refuse until configured

  const header = req.headers.authorization;
  if (!header || !header.startsWith("Basic ")) return false;
  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  const sep = decoded.indexOf(":");
  if (sep === -1) return false;
  const user = decoded.slice(0, sep);
  const pass = decoded.slice(sep + 1);
  return user === expectedUser && pass === expectedPass;
}

adminRouter.get("/report", async (req, res) => {
  if (!checkBasicAuth(req)) {
    res.set("WWW-Authenticate", 'Basic realm="admin"');
    res.status(401).send("Unauthorized");
    return;
  }
  const orders = await readOrders();
  const report = buildReport(orders);
  res.type("text/plain; charset=utf-8").send(report);
});
