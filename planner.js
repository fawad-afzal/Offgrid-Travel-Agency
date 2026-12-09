const selectedPlan = [];
const catalogueGrid = document.getElementById("catalogueGrid");
const selectedItems = document.getElementById("selectedItems");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
function getQuantityLimit(item) {
  return Math.min(item.capacity, QUANTITY_LIMIT_FACTOR);
}
function getFilteredOptions() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  return travelOptions.filter(
    (item) =>
      item.name.toLowerCase().includes(term) &&
      (category === "all" || item.category === category),
  );
}
function renderCatalogue() {
  const list = getFilteredOptions();
  catalogueGrid.textContent = "";
  document.getElementById("resultCount").textContent =
    `${list.length} option${list.length === 1 ? "" : "s"} found`;
  if (!list.length) {
    const p = document.createElement("p");
    p.className = "empty-state";
    p.textContent =
      "No journeys match your search. Try another name or category.";
    catalogueGrid.appendChild(p);
    return;
  }
  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "option-card";
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    const body = document.createElement("div");
    body.className = "option-body";
    const tag = document.createElement("span");
    tag.className = "category-tag";
    tag.textContent = item.category;
    const title = document.createElement("h3");
    title.textContent = item.name;
    const desc = document.createElement("p");
    desc.textContent = item.description;
    const foot = document.createElement("div");
    foot.className = "option-foot";
    const price = document.createElement("strong");
    price.textContent = formatMoney(item.price);
    const add = document.createElement("button");
    add.className = "btn btn-small btn-gold";
    add.type = "button";
    add.textContent = "Add +";
    add.addEventListener("click", () => addItem(item.id));
    foot.append(price, add);
    body.append(tag, title, desc, foot);
    card.append(img, body);
    catalogueGrid.appendChild(card);
  });
}
function addItem(id) {
  const item = travelOptions.find((record) => record.id === id);
  if (!item) return;
  let index = 0;
  while (index < selectedPlan.length && selectedPlan[index].id !== id) {
    index++;
  }
  if (
    item.category === "Destination" &&
    selectedPlan.some(
      (entry) =>
        travelOptions.find((x) => x.id === entry.id).category ===
          "Destination" && entry.id !== id,
    )
  ) {
    alert(
      "Your OFFGRID plan can include one main destination. Remove the current destination before choosing another.",
    );
    return;
  }
  if (index < selectedPlan.length) {
    selectedPlan[index].quantity = Math.min(
      getQuantityLimit(item),
      selectedPlan[index].quantity + 1,
    );
  } else {
    selectedPlan.push({ id: item.id, quantity: 1 });
  }
  renderPlan();
}
function updateQuantity(id, value) {
  const entry = selectedPlan.find((x) => x.id === id);
  const item = travelOptions.find((x) => x.id === id);
  if (!entry || !item) return;
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    entry.quantity = 1;
  } else {
    entry.quantity = Math.min(quantity, getQuantityLimit(item));
  }
  renderPlan();
}
function removeItem(id) {
  const index = selectedPlan.findIndex((x) => x.id === id);
  if (index !== -1) selectedPlan.splice(index, 1);
  renderPlan();
}
function calculateQuote() {
  let subtotal = 0;
  for (let i = 0; i < selectedPlan.length; i++) {
    const item = travelOptions.find((x) => x.id === selectedPlan[i].id);
    if (
      !item ||
      !Number.isFinite(item.price) ||
      !Number.isInteger(selectedPlan[i].quantity) ||
      selectedPlan[i].quantity < 1
    ) {
      throw new Error(
        "A selected travel option has invalid price or quantity.",
      );
    }
    subtotal += item.price * selectedPlan[i].quantity;
  }
  const distinct = selectedPlan.length;
  const discount =
    distinct >= 3
      ? Math.round(subtotal * (DISCOUNT_RATE / 100) * 100) / 100
      : 0;
  const service = distinct > 0 ? SERVICE_CHARGE : 0;
  return {
    subtotal,
    discount,
    service,
    total: subtotal - discount + service,
    distinct,
  };
}
function renderPlan() {
  selectedItems.textContent = "";
  if (!selectedPlan.length) {
    const p = document.createElement("p");
    p.className = "empty-state";
    p.textContent = "Your plan is empty. Add an option to begin.";
    selectedItems.appendChild(p);
  }
  selectedPlan.forEach((entry) => {
    const item = travelOptions.find((x) => x.id === entry.id);
    if (!item) return;
    const row = document.createElement("div");
    row.className = "selected-row";
    const info = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const line = document.createElement("small");
    line.textContent = `${formatMoney(item.price)} each · ${formatMoney(item.price * entry.quantity)}`;
    info.append(name, line);
    const controls = document.createElement("div");
    controls.className = "quantity-controls";
    const qty = document.createElement("input");
    qty.type = "number";
    qty.min = "1";
    qty.max = String(getQuantityLimit(item));
    qty.value = String(entry.quantity);
    qty.setAttribute("aria-label", `Quantity for ${item.name}`);
    qty.addEventListener("change", () => updateQuantity(item.id, qty.value));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeItem(item.id));
    controls.append(qty, remove);
    row.append(info, controls);
    selectedItems.appendChild(row);
  });
  let q;
  try {
    q = calculateQuote();
  } catch (error) {
    const warning = document.createElement("p");
    warning.className = "budget-message over";
    warning.textContent =
      "We could not calculate this quotation. Please remove the invalid option and try again.";
    selectedItems.appendChild(warning);
    console.error(error);
    q = {
      subtotal: 0,
      discount: 0,
      service: 0,
      total: 0,
      distinct: selectedPlan.length,
    };
  }
  document.getElementById("distinctCount").textContent = q.distinct;
  document.getElementById("subtotal").textContent = formatMoney(q.subtotal);
  document.getElementById("discount").textContent =
    "−" + formatMoney(q.discount);
  document.getElementById("serviceCharge").textContent = formatMoney(q.service);
  document.getElementById("finalTotal").textContent = formatMoney(q.total);
  document.getElementById("discountNote").textContent =
    `${DISCOUNT_RATE}% discount applies to 3 or more distinct options.`;
  checkBudget();
}
function checkBudget() {
  const field = document.getElementById("budgetInput");
  const message = document.getElementById("budgetMessage");
  const raw = field.value;
  message.className = "budget-message";
  message.style.color = "";
  if (raw.trim() === "") {
    message.textContent = "Enter a budget to check your plan.";
    return;
  }
  const budget = Number(raw);
  if (!Number.isFinite(budget) || budget < 0) {
    message.textContent = "Please enter a valid budget (zero or more).";
    message.classList.add("over");
    message.style.color = "#ff9b91";
    return;
  }
  const total = calculateQuote().total;
  if (total === budget) {
    message.textContent = "Your plan is exactly on budget.";
    message.classList.add("within");
    message.style.color = "#a9d8b5";
  } else if (total < budget) {
    message.textContent = `Within budget — ${formatMoney(budget - total)} remaining.`;
    message.classList.add("within");
    message.style.color = "#a9d8b5";
  } else {
    message.textContent = `Over budget by ${formatMoney(total - budget)}.`;
    message.classList.add("over");
    message.style.color = "#ff9b91";
  }
}
function clearPlan() {
  if (confirm("Are you sure you want to clear your journey?")) {
    selectedPlan.splice(0, selectedPlan.length);
    renderPlan();
  }
}
function continueToRequest() {
  if (!selectedPlan.length) {
    alert("Please add at least one option to your journey first.");
    return;
  }
  const quote = calculateQuote();
  sessionStorage.setItem(
    "offgridQuote",
    JSON.stringify({
      items: selectedPlan.map((x) => ({ id: x.id, quantity: x.quantity })),
      total: quote.total,
      currency: CURRENCY,
    }),
  );
  window.location.href = "registration.html";
}
searchInput.addEventListener("input", renderCatalogue);
categoryFilter.addEventListener("change", renderCatalogue);
document.getElementById("resetFilters").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  renderCatalogue();
});
document.getElementById("budgetInput").addEventListener("input", checkBudget);
document.getElementById("clearPlan").addEventListener("click", clearPlan);
document
  .getElementById("continueButton")
  .addEventListener("click", continueToRequest);
renderCatalogue();
renderPlan();
