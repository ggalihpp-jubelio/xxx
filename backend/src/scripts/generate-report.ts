import { writeFile } from "node:fs/promises";
import { readOrders } from "../lib/store.js";
import { buildBlockReport } from "../lib/blockReport.js";

async function main() {
  const outPath = process.argv[2];
  const orders = await readOrders();
  const report = buildBlockReport(orders);

  if (outPath) {
    await writeFile(outPath, report, "utf8");
    console.log(`Report written to ${outPath}`);
  } else {
    process.stdout.write(report);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
