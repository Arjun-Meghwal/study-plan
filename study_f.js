// ====== Add Task Function ======
function addtask() {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  if (!title || !desc || !subject || !dueDate) {
    alert("Please fill all fields!");
    return;
  }

  const taskList = document.getElementById("taskList");

  // Create task card box
  const card = document.createElement("div");
  card.style.border = "1px solid #444";
  card.style.padding = "10px";
  card.style.margin = "10px 0";
  card.style.borderRadius = "5px";
  card.style.backgroundColor = "#f5f5f5";
  card.style.boxSizing="border-box";
  card.style.width="100%";
  card.style.maxWidth="250px";
  // card.style.display="flex";


  // Task content
  const content = `
    <strong>Title:</strong> ${title}<br>
    <strong>Subject:</strong> ${subject}<br>
    <strong>Due Date:</strong> ${dueDate}<br>
    <strong>Priority:</strong> ${priority}<br>
    <strong>Description:</strong> ${desc}
  `;

  card.innerHTML = content;
  taskList.appendChild(card);

  // Clear input fields
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
  document.getElementById("subject").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").value = "priority";
}

// ====== Weekly Goal Add Function ======
document.getElementById("goalForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const goalInput = document.getElementById("goalInput").value.trim();
  const goalDay = document.getElementById("goalDay").value;

  if (!goalInput || !goalDay) {
    alert("Please fill both fields!");
    return;
  }

  const goalList = document.getElementById("weeklyGoalList");

  // Create goal card box
  const goalCard = document.createElement("div");
  goalCard.style.border = "1px solid green";
  goalCard.style.padding = "10px";
  goalCard.style.margin = "10px 0";
  goalCard.style.borderRadius = "5px";
  goalCard.style.backgroundColor = "#eaffea";


  // Goal content
  goalCard.innerHTML = `
    <strong>Day:</strong> ${goalDay}<br>
    <strong>Goal:</strong> ${goalInput}
  `;

  goalList.appendChild(goalCard);

  // Clear fields
  document.getElementById("goalInput").value = "";
  document.getElementById("goalDay").value = "";
});
