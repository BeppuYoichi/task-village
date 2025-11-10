let coins = 0;
let tasks = [];
let shopItems = [
  { name: "小さな家", cost: 10, owned: 0 },
  { name: "畑", cost: 20, owned: 0 },
  { name: "街灯", cost: 8, owned: 0 },
  { name: "井戸", cost: 15, owned: 0 }
];

const coinsEl = document.getElementById("coins");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const shopEl = document.getElementById("shop");
const villageEl = document.getElementById("village");

function updateCoins() {
  coinsEl.textContent = coins;
  localStorage.setItem("coins", coins);
}

function renderTasks() {
  taskList.innerHTML = "";
  const pending = tasks.filter(t => !t.done);
  pending.forEach((task, indexInPending) => {
    const li = document.createElement("li");
    li.textContent = task.title;
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "完了 +4";
    // 元配列のインデックスに変換
    const realIndex = tasks.findIndex(t => !t.done && t.title === task.title);
    doneBtn.onclick = () => completeTask(realIndex);
    li.appendChild(doneBtn);
    taskList.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderShop() {
  shopEl.innerHTML = "";
  shopItems.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "shop-item";
    div.innerHTML = `
      <strong>${item.name}</strong><br>
      価格: ${item.cost} / 所有: <span class="owned">${item.owned}</span><br>
      <button ${coins < item.cost ? "disabled" : ""}>購入</button>
    `;
    div.querySelector("button").onclick = () => buyItem(i);
    shopEl.appendChild(div);
  });
  localStorage.setItem("shopItems", JSON.stringify(shopItems));
}

function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;
  tasks.push({ title, done: false });
  coins += 1;
  taskInput.value = "";
  updateCoins();
  renderTasks();
  renderShop();
}

function completeTask(index) {
  tasks[index].done = true;
  coins += 4;
  updateCoins();
  renderTasks();
  renderShop();
}

function buyItem(index) {
  if (coins >= shopItems[index].cost) {
    coins -= shopItems[index].cost;
    shopItems[index].owned++;
    updateCoins();
    renderShop();
    renderVillage();
  }
}

function renderVillage() {
  const houses = shopItems.find(i => i.name === "小さな家").owned;
  const farms  = shopItems.find(i => i.name === "畑").owned;
  const lights = shopItems.find(i => i.name === "街灯").owned;
  const wells  = shopItems.find(i => i.name === "井戸").owned;

  if (houses + farms + lights + wells === 0) {
    villageEl.textContent = "🌱 ここはあなたの村（まだ何もない）";
  } else {
    villageEl.innerHTML = "";
    for (let i = 0; i < houses; i++) villageEl.innerHTML += "🏠 ";
    for (let i = 0; i < farms;  i++) villageEl.innerHTML += "🌾 ";
    for (let i = 0; i < wells;  i++) villageEl.innerHTML += "💧 ";
    for (let i = 0; i < lights; i++) villageEl.innerHTML += "💡 ";
  }
}

// データ読み込み
window.onload = () => {
  coins = Number(localStorage.getItem("coins")) || 0;
  tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  shopItems = JSON.parse(localStorage.getItem("shopItems") || JSON.stringify(shopItems));
  updateCoins();
  renderTasks();
  renderShop();
  renderVillage();
};

addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;
  const now = Date.now();
  tasks.push({ title, done: false, createdAt: now, completedAt: null });
  coins += 1;
  taskInput.value = "";
  updateCoins();
  renderTasks();
  renderShop();
}

function completeTask(index) {
  tasks[index].done = true;
  tasks[index].completedAt = Date.now();
  coins += 4;
  updateCoins();
  renderTasks();
  renderShop();
}