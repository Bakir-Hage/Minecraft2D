let selectedTool = null;
let selectedInventoryItem = null;
let inventory = {};

const initialWorld = [
  [
    "grass",
    "grass",
    "grass",
    "tree",
    "grass",
    "grass",
    "tree",
    "grass",
    "grass",
    "grass",
  ],
  [
    "grass",
    "grass",
    "grass",
    "tree",
    "grass",
    "grass",
    "tree",
    "grass",
    "grass",
    "grass",
  ],
  [
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
    "dirt",
  ],
  [
    "dirt",
    "rock",
    "dirt",
    "dirt",
    "rock",
    "dirt",
    "dirt",
    "rock",
    "dirt",
    "dirt",
  ],
  [
    "rock",
    "rock",
    "dirt",
    "dirt",
    "rock",
    "rock",
    "dirt",
    "rock",
    "rock",
    "dirt",
  ],
  [
    "rock",
    "rock",
    "rock",
    "dirt",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
  ],
  [
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
  ],
  [
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
    "rock",
  ],
];

let world = [];

const toolRules = {
  axe: "tree",
  pickaxe: "rock",
  shovel: "dirt",
};

function init() {
  resetGame();
  renderWorld();
  setupEventListeners();
}

function resetGame() {
  world = initialWorld.map((r) => [...r]);
  inventory = {};
  selectedTool = null;
  selectedInventoryItem = null;
  updateDisplay();
  renderInventory();
}

function renderWorld() {
  const worldDiv = document.getElementById("world");
  worldDiv.innerHTML = "";

  world.forEach((row, r) => {
    row.forEach((type, c) => {
      const tile = document.createElement("div");
      tile.className = `tile ${type}`;
      tile.onclick = () => handleTileClick(r, c);
      worldDiv.appendChild(tile);
    });
  });
}

function handleTileClick(r, c) {
  const type = world[r][c];
  if (selectedInventoryItem && type === "empty")
    placeTile(r, c, selectedInventoryItem);
  else if (selectedTool && toolRules[selectedTool] === type)
    removeTile(r, c, type);
}

function removeTile(r, c, type) {
  world[r][c] = "empty";
  inventory[type] = (inventory[type] || 0) + 1;
  renderWorld();
  renderInventory();
}

function placeTile(r, c, type) {
  world[r][c] = type;
  inventory[type]--;
  if (!inventory[type]) delete inventory[type];
  selectedInventoryItem = null;
  renderWorld();
  renderInventory();
  updateDisplay();
}

function renderInventory() {
  const div = document.getElementById("inventory");
  div.innerHTML = "";
  if (!Object.keys(inventory).length) {
    div.textContent = "Empty";
    return;
  }
  for (const [type, count] of Object.entries(inventory)) {
    const item = document.createElement("div");
    item.className = "inventory-item";
    if (selectedInventoryItem === type) item.classList.add("selected");
    item.textContent = `${type} (${count})`;
    item.onclick = () => selectInventoryItem(type);
    div.appendChild(item);
  }
}

function selectTool(tool) {
  selectedTool = tool;
  selectedInventoryItem = null;
  document
    .querySelectorAll(".tool")
    .forEach((b) => b.classList.remove("selected"));
  document.querySelector(`[data-tool="${tool}"]`).classList.add("selected");
  updateDisplay();
}

function selectInventoryItem(type) {
  selectedInventoryItem = type;
  selectedTool = null;
  document
    .querySelectorAll(".tool")
    .forEach((b) => b.classList.remove("selected"));
  updateDisplay();
  renderInventory();
}

function updateDisplay() {
  document.getElementById("selected-tool-display").textContent =
    selectedTool || "None";
  document.getElementById("mode-display").textContent = selectedInventoryItem
    ? `Place ${selectedInventoryItem}`
    : "Remove";
}

function setupEventListeners() {
  document
    .querySelectorAll(".tool")
    .forEach((btn) => (btn.onclick = () => selectTool(btn.dataset.tool)));

  document.getElementById("reset-btn").onclick = () => {
    resetGame();
    renderWorld();
  };

  document.getElementById("start-btn").onclick = () => {
    document.getElementById("landing-page").style.display = "none";
    document.getElementById("game-page").style.display = "block";
  };
}

init();
