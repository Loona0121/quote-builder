// Money is handled in cents to avoid decimal rounding errors.
const DISCOUNT_MIN_QTY = 100;
const DISCOUNT_PERCENT = 10;

function lineTotal(priceCents, qty) {
  const gross = priceCents * qty;
  if (qty < DISCOUNT_MIN_QTY) return gross;
  return gross - Math.round((gross * DISCOUNT_PERCENT) / 100);
}

function quoteTotal(lines) {
  return lines.reduce((sum, l) => sum + lineTotal(l.priceCents, l.qty), 0);
}

// Same product twice goes on one line, so the discount counts every unit
function addLine(lines, product, qty) {
  if (!Number.isInteger(qty) || qty < 1) return lines;
  if (lines.some((l) => l.id === product.id)) {
    return lines.map((l) => (l.id === product.id ? { ...l, qty: l.qty + qty } : l));
  }
  return [...lines, { ...product, qty }];
}

// For the Node tests
if (typeof module !== "undefined") module.exports = { lineTotal, quoteTotal, addLine };
