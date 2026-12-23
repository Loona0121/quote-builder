const test = require("node:test");
const assert = require("node:assert");
const { lineTotal, quoteTotal, addLine } = require("./pricing.js");

const pen = { id: "pen", name: "Pen", priceCents: 50 };

// Pricing tests with amounts in cents
test("no discount at 99 units", () => assert.strictEqual(lineTotal(50, 99), 4950));
test("10% off at exactly 100 units", () => assert.strictEqual(lineTotal(50, 100), 4500));
test("same product added twice is combined and discounted", () => {
  const lines = addLine(addLine([], pen, 60), pen, 40);
  assert.strictEqual(lines.length, 1);
  assert.strictEqual(quoteTotal(lines), 4500);
});
test("different products do not combine for the discount", () => {
  const lines = addLine(addLine([], pen, 60), { id: "mug", priceCents: 600 }, 40);
  assert.strictEqual(quoteTotal(lines), 3000 + 24000);
});
test("invalid quantities are ignored", () => {
  for (const qty of [0, -1, 1.5, NaN]) assert.deepStrictEqual(addLine([], pen, qty), []);
});
