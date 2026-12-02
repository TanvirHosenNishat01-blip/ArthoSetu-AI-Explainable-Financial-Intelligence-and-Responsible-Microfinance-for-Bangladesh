import test from "node:test";
import assert from "node:assert/strict";
import f from "../src/demo/finance.json" with { type: "json" };
test("November ledger and chart reconcile", () => {
  assert.equal(f.business + f.household + f.existing, f.expenses);
  assert.equal(f.revenue - f.expenses, f.cash);
  assert.equal(
    f.weeks.reduce((sum, w) => sum + w[0], 0),
    f.revenue,
  );
  assert.equal(
    f.weeks.reduce((sum, w) => sum + w[1], 0),
    f.expenses,
  );
});
test("normal installment leaves 2,292", () => {
  assert.equal(f.normal.before, f.cash);
  assert.equal(f.normal.revenue, f.revenue);
  assert.equal(f.normal.before - f.payment, f.normal.after);
  assert.equal(f.normal.after, 2292);
  assert.equal(Number(((100 * f.payment) / f.cash).toFixed(1)), f.share);
});
test("15% revenue stress creates a 4,458 shortfall", () => {
  assert.equal(f.stress.revenue, f.revenue * 0.85);
  assert.equal(f.stress.revenue - f.expenses, f.stress.before);
  assert.equal(f.stress.before - f.payment, f.stress.after);
  assert.equal(f.stress.after, -4458);
});
