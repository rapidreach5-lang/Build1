const goalNameInput = document.getElementById("goalName");
const targetInput = document.getElementById("targetAmount");
const savedInput = document.getElementById("savedAmount");
const monthlyInput = document.getElementById("monthlySave");
const addBtn = document.getElementById("addBtn");
const goalsList = document.getElementById("goalsList");

// Load existing list of goals from browser storage (or start empty)
let goals = JSON.parse(localStorage.getItem("multiGoals")) || [];

function saveAndRender() {
  localStorage.setItem("multiGoals", JSON.stringify(goals));
  renderGoals();
}

function renderGoals() {
  goalsList.innerHTML = "";

  goals.forEach((goal, index) => {
    const remaining = Math.max(0, goal.target - goal.saved);
    const monthsLeft = Math.ceil(remaining / goal.monthly);
    const percent = Math.min(100, Math.round((goal.saved / goal.target) * 100));

    const futureDate = new Date();
    futureDate.setMonth(futureDate.getMonth() + monthsLeft);
    const dateString = futureDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });

    const statusText =
      monthsLeft === 0
        ? "Goal reached!"
        : `Ready in ${monthsLeft} mo (${dateString})`;

    const card = document.createElement("div");
    card.className = "goal-item";
    card.innerHTML = `
      <div class="goal-header">
        <h3>${goal.name}</h3>
        <span class="goal-date">${statusText}</span>
      </div>
      <div class="bar-bg">
        <div class="bar-fill" style="width: ${percent}%"></div>
      </div>
      <div class="goal-meta">
        <span>€${goal.saved.toLocaleString()} / €${goal.target.toLocaleString()} (${percent}%)</span>
        <span>+€${goal.monthly}/mo</span>
      </div>
      <div class="actions">
        <button class="btn-deposit" onclick="addDeposit(${index})">+ Log €100 Saved</button>
        <button class="btn-delete" onclick="deleteGoal(${index})">Delete</button>
      </div>
    `;
    goalsList.appendChild(card);
  });
}

addBtn.addEventListener("click", () => {
  const name = goalNameInput.value.trim() || "Untitled Goal";
  const target = Number(targetInput.value);
  const saved = Number(savedInput.value) || 0;
  const monthly = Number(monthlyInput.value);

  if (!target || monthly <= 0) {
    alert("Enter a target amount and a monthly savings amount greater than 0.");
    return;
  }

  goals.push({ name, target, saved, monthly });
  goalNameInput.value = "";
  targetInput.value = "";
  savedInput.value = "";
  monthlyInput.value = "";
  saveAndRender();
});

function addDeposit(index) {
  goals[index].saved += 100;
  saveAndRender();
}

function deleteGoal(index) {
  goals.splice(index, 1);
  saveAndRender();
}

// Render saved goals immediately on page load
renderGoals();