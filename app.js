const valueData = [
  { name: "Huge Ascended Dragon", category: "Pet", rarity: "Secret", demand: "High", value: 1350000000 },
  { name: "Titanic Galaxy Cat", category: "Pet", rarity: "Exclusive", demand: "High", value: 4200000000 },
  { name: "Rainbow Ascended Griffin", category: "Pet", rarity: "Mythical", demand: "Medium", value: 148000000 },
  { name: "Void Emperor Egg", category: "Egg", rarity: "Limited", demand: "High", value: 560000000 },
  { name: "Arcane Boost Enchant V", category: "Enchant", rarity: "Rare", demand: "Medium", value: 8200000 },
  { name: "Super Lucky Potion", category: "Item", rarity: "Rare", demand: "Medium", value: 1900000 },
  { name: "Golden Ascended Phoenix", category: "Pet", rarity: "Legendary", demand: "Medium", value: 91000000 },
  { name: "Orb of Infinity", category: "Item", rarity: "Mythical", demand: "Low", value: 33000000 },
  { name: "Crystal Hatch Egg", category: "Egg", rarity: "Event", demand: "High", value: 110000000 },
  { name: "Treasure Hunter Enchant VIII", category: "Enchant", rarity: "Epic", demand: "Low", value: 6500000 }
];

const tableBody = document.getElementById("value-table");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const emptyState = document.getElementById("empty-state");
const totalListings = document.getElementById("total-listings");
const highestValue = document.getElementById("highest-value");
const averageValue = document.getElementById("average-value");

const formatGems = (num) => `${num.toLocaleString()} 💎`;

const demandClass = (demand) => {
  switch (demand) {
    case "High":
      return "high";
    case "Medium":
      return "medium";
    default:
      return "low";
  }
};

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const sortBy = sortSelect.value;

  let rows = valueData.filter((entry) => {
    const matchesSearch = entry.name.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || entry.category === category;
    return matchesSearch && matchesCategory;
  });

  rows.sort((a, b) => {
    if (sortBy === "value-desc") return b.value - a.value;
    if (sortBy === "value-asc") return a.value - b.value;
    return a.name.localeCompare(b.name);
  });

  renderTable(rows);
  renderStats(rows);
}

function renderTable(rows) {
  tableBody.innerHTML = "";

  if (rows.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  rows.forEach((entry) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${entry.name}</td>
      <td>${entry.category}</td>
      <td>${entry.rarity}</td>
      <td><span class="badge ${demandClass(entry.demand)}">${entry.demand}</span></td>
      <td>${formatGems(entry.value)}</td>
    `;
    tableBody.appendChild(tr);
  });
}

function renderStats(rows) {
  totalListings.textContent = rows.length;

  if (rows.length === 0) {
    highestValue.textContent = "-";
    averageValue.textContent = "-";
    return;
  }

  const highest = Math.max(...rows.map((entry) => entry.value));
  const avg = rows.reduce((sum, entry) => sum + entry.value, 0) / rows.length;

  highestValue.textContent = formatGems(highest);
  averageValue.textContent = formatGems(Math.round(avg));
}

[searchInput, categorySelect, sortSelect].forEach((el) => {
  el.addEventListener("input", applyFilters);
  el.addEventListener("change", applyFilters);
});

applyFilters();
