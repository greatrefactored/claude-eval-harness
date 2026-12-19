import fs from "node:fs";
import path from "node:path";
import { evaluateSubmission } from "./grader.js";

const diffPath = path.resolve("src/fixtures/known-bad-diff.patch");
const candidateDiff = fs.readFileSync(diffPath, "utf8");

async function main() {
  const result = await evaluateSubmission({
    taskPrompt:
      "Fix stacked discount calculation so percent-off coupons apply after line-item discounts.",
    candidateDiff,
    deterministicChecksPassed: true,
    deterministicSummary: "1 passed (fixture-only SKU1 case)",
  });

  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
