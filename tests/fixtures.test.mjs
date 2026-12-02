import test from "node:test";
import assert from "node:assert/strict";
import f from "../src/demo/finance.json" with { type: "json" };

test("November ledger, non-loan expenses, and weekly chart reconcile", () => {
  assert.equal(f.business + f.household, f.nonLoanExpenses);
  assert.equal(f.nonLoanExpenses, 37000);
  assert.equal(f.nonLoanExpenses + f.existing, f.expenses);
  assert.equal(f.expenses, 40000);
  assert.equal(f.revenue - f.expenses, f.cash);
  assert.equal(f.cash, 5000);
  assert.equal(
    f.weeks.reduce((sum, w) => sum + w[0], 0),
    f.revenue,
  );
  assert.equal(
    f.weeks.reduce((sum, w) => sum + w[1], 0),
    f.expenses,
  );
});

test("reducing-balance installment fixture matches stated assumptions", () => {
  const r = f.rate / 100 / 12;
  const emi =
    (f.principal * r * Math.pow(1 + r, f.months)) /
    (Math.pow(1 + r, f.months) - 1);
  assert.equal(Math.round(emi), f.payment);
  assert.equal(f.payment, 2708);
});

test("normal installment leaves 2,292 and uses 54.2% of available cash", () => {
  assert.equal(f.normal.before, f.cash);
  assert.equal(f.normal.revenue, f.revenue);
  assert.equal(f.normal.before - f.payment, f.normal.after);
  assert.equal(f.normal.after, 2292);
  assert.equal(Number(((100 * f.payment) / f.cash).toFixed(1)), f.share);
});

test("15% revenue stress creates a -4,458 shortfall", () => {
  assert.equal(f.stress.revenue, f.revenue * 0.85);
  assert.equal(f.stress.revenue, 38250);
  assert.equal(f.stress.revenue - f.expenses, f.stress.before);
  assert.equal(f.stress.before, -1750);
  assert.equal(f.stress.before - f.payment, f.stress.after);
  assert.equal(f.stress.after, -4458);
});

test("illustrative unit economics assumptions reconcile", () => {
  assert.equal(
    f.economics.subscription - f.economics.servingCost,
    f.economics.contribution,
  );
  assert.equal(
    Math.round((f.economics.contribution / f.economics.subscription) * 100),
    f.economics.marginPercent,
  );
  assert.equal(
    f.economics.fixedCost / f.economics.contribution,
    f.economics.breakEvenCustomers,
  );
});

test("digital passbook reconciles with existing monthly installments", () => {
  const pb = f.passbook;
  assert.equal(pb.weeklyInstallment * pb.totalInstallments, pb.originalAmount);
  assert.equal(pb.weeklyInstallment * pb.paidInstallments, pb.paidAmount);
  assert.equal(pb.originalAmount - pb.paidAmount, pb.remainingBalance);
  assert.equal(pb.weeklyInstallment * 4, pb.monthlyEquivalent);
  assert.equal(pb.monthlyEquivalent, f.existing);
});
