// Sample products
const PRODUCTS = [
  { id: "pen", name: "Pen", priceCents: 50 },
  { id: "notebook", name: "Notebook", priceCents: 250 },
  { id: "mug", name: "Mug", priceCents: 600 },
  { id: "shirt", name: "T-shirt", priceCents: 1200 },
];
const STORAGE_KEY = "quotes";

let lines = [];
let messageTimer;

const $ = (id) => document.getElementById(id);
const money = (cents) => "$" + (cents / 100).toFixed(2);

function cell(text) {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
}

function loadQuotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function showMessage(text) {
  $("message").textContent = text;
  clearTimeout(messageTimer);
  $("message").classList.add("show");
  messageTimer = setTimeout(() => $("message").classList.remove("show"), 1800);
}

function renderLines() {
  $("lines").replaceChildren(
    ...lines.map((line) => {
      const row = document.createElement("tr");
      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.onclick = () => {
        lines = lines.filter((l) => l.id !== line.id);
        renderLines();
      };
      const gross = line.priceCents * line.qty;
      const total = lineTotal(line.priceCents, line.qty);
      const action = document.createElement("td");
      action.append(remove);
      row.append(
        cell(line.name),
        cell(line.qty),
        cell(money(line.priceCents)),
        cell(total < gross ? "-" + money(gross - total) : money(0)),
        cell(money(total)),
        action
      );
      return row;
    })
  );
  $("total").textContent = money(quoteTotal(lines));
  $("save").disabled = lines.length === 0;
}

function renderSaved() {
  $("saved").replaceChildren(
    ...loadQuotes().map((q, index) => {
      const row = document.createElement("tr");
      row.append(
        cell(q.customer),
        cell(q.lines.map((l) => `${l.qty} x ${l.name}`).join(", ")),
        cell(new Date(q.savedAt).toLocaleString()),
        cell(money(q.totalCents))
      );
      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.onclick = () => confirmRemove(index, q.customer);
      const action = document.createElement("td");
      action.append(remove);
      row.append(action);
      return row;
    })
  );
}

function confirmRemove(index, customer) {
  const dialog = $("confirm");
  $("confirm-text").textContent = `The saved quote for ${customer} will be deleted.`;
  // Reset or pressing Esc would reuse the last answer
  dialog.returnValue = "";
  dialog.onclose = () => {
    if (dialog.returnValue === "remove") removeQuote(index);
  };
  dialog.showModal();
}

function removeQuote(index) {
  const quotes = loadQuotes();
  quotes.splice(index, 1);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
  } catch {
    showMessage("Could not remove. Browser storage is unavailable.");
    return;
  }
  renderSaved();
  showMessage("Quote removed.");
}

// Reset the quantity when a different product is picked
$("product").onchange = () => {
  $("qty").value = "";
};

$("add-form").onsubmit = (event) => {
  event.preventDefault();
  const product = PRODUCTS.find((p) => p.id === $("product").value);
  lines = addLine(lines, product, Number($("qty").value));
  renderLines();
};

$("save").onclick = () => {
  // Ignore extra spaces so a blank name isn't accepted
  const customer = $("customer").value.trim();
  $("customer").value = customer;
  if (!$("customer").reportValidity()) return;
  const quote = {
    customer,
    savedAt: new Date().toISOString(),
    lines,
    // Keep the total as quoted even if prices change later
    totalCents: quoteTotal(lines),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([quote, ...loadQuotes()]));
  } catch {
    showMessage("Could not save. Browser storage is unavailable.");
    return;
  }
  showMessage("Quote saved.");
  lines = [];
  $("customer").value = "";
  renderLines();
  renderSaved();
};

$("product").replaceChildren(
  ...PRODUCTS.map((p) => new Option(`${p.name} (${money(p.priceCents)})`, p.id))
);
renderLines();
renderSaved();