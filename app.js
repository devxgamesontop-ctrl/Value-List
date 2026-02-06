const entries = [
  { name: "Huge Ascended Dragon", category: "Pet", rarity: "Secret", value: 1350000000, demand: "High", image: "https://api.dicebear.com/8.x/bottts/png?seed=HugeDragon" },
  { name: "Titanic Galaxy Cat", category: "Pet", rarity: "Exclusive", value: 4200000000, demand: "High", image: "https://api.dicebear.com/8.x/bottts/png?seed=GalaxyCat" },
  { name: "Rainbow Griffin", category: "Pet", rarity: "Mythical", value: 148000000, demand: "Medium", image: "https://api.dicebear.com/8.x/bottts/png?seed=RainbowGriffin" },
  { name: "Void Emperor Egg", category: "Egg", rarity: "Limited", value: 560000000, demand: "High", image: "https://api.dicebear.com/8.x/shapes/png?seed=VoidEgg" },
  { name: "Super Lucky Potion", category: "Item", rarity: "Rare", value: 1900000, demand: "Medium", image: "https://api.dicebear.com/8.x/shapes/png?seed=LuckyPotion" },
  { name: "Treasure Hunter VIII", category: "Enchant", rarity: "Epic", value: 6500000, demand: "Low", image: "https://api.dicebear.com/8.x/shapes/png?seed=TreasureEnchant" }
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const chips = document.getElementById("chips");
const empty = document.getElementById("empty");

let activeCategory = "all";

const gems = (n) => `${n.toLocaleString()} 💎`;

function card(entry) {
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `
    <img src="${entry.image}" alt="${entry.name}" loading="lazy" />
    <div class="card-body">
      <strong>${entry.name}</strong>
      <div class="meta">${entry.category} • ${entry.rarity} • ${entry.demand} demand</div>
      <div class="value">${gems(entry.value)}</div>
      <button class="toggle">Show details</button>
      <p class="details" hidden>Tip: High demand pets/items usually trade faster.</p>
    </div>
  `;

  const btn = el.querySelector(".toggle");
  const details = el.querySelector(".details");

  btn.addEventListener("click", () => {
    details.hidden = !details.hidden;
    btn.textContent = details.hidden ? "Show details" : "Hide details";
  });

  return el;
}

function render() {
  const query = search.value.trim().toLowerCase();

  const filtered = entries.filter((e) => {
    const matchesCategory = activeCategory === "all" || e.category === activeCategory;
    const matchesQuery = e.name.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = "";

  filtered.forEach((e) => grid.appendChild(card(e)));
  empty.hidden = filtered.length > 0;
}

chips.addEventListener("click", (event) => {
  const btn = event.target.closest(".chip");
  if (!btn) return;

  activeCategory = btn.dataset.category;

  document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
  btn.classList.add("active");

  render();
});

search.addEventListener("input", render);

render();
