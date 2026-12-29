// Find the HTML elements we need
const form = document.getElementById("assignment-form");
const message = document.getElementById("form-message");
const list = document.getElementById("assignment-list");
const emptyMessage = document.getElementById("empty-message");

const STORAGE_KEY = "assignments";

// Load saved assignments, or start with an empty list
function loadAssignments() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (item) => item && typeof item.title === "string" && typeof item.dueDate === "string"
    );
  } catch {
    return [];
  }
}

// Save the list in the browser
function saveAssignments() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  } catch {
    message.textContent = "Your changes could not be saved.";
  }
}

let assignments = loadAssignments();

// Work out how many days are left until a date
function daysUntil(dateText) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateText + "T00:00:00");
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
}

// Make a button that runs a function when clicked
function makeButton(text, label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.setAttribute("aria-label", `${text}: ${label}`);
  button.addEventListener("click", onClick);
  return button;
}
// Show a warning about urgent assignments
function updateReminder() {
  const reminder = document.getElementById("reminder");
  const unfinished = assignments.filter((item) => !item.completed);
  const overdue = unfinished.filter((item) => daysUntil(item.dueDate) < 0).length;
  const dueSoon = unfinished.filter((item) => {
    const days = daysUntil(item.dueDate);
    return days >= 0 && days <= 3;
  }).length;

  const parts = [];
  if (overdue > 0) parts.push(`${overdue} overdue`);
  if (dueSoon > 0) parts.push(`${dueSoon} due within 3 days`);

  reminder.textContent = parts.length ? `Reminder: ${parts.join(", ")}.` : "";
}
// Draw the list on the page
function showAssignments() {
  updateReminder();
  list.textContent = "";
  emptyMessage.hidden = assignments.length > 0;

  assignments.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  for (const item of assignments) {
    const days = daysUntil(item.dueDate);
    const li = document.createElement("li");

    let timeText = days + " days left";
    if (days === 0) timeText = "Due today";
    if (days === 1) timeText = "1 day left";
    if (days < 0) timeText = "Overdue";

    if (item.completed) {
      timeText = "Completed";
      li.classList.add("completed");
    } else if (days < 0) {
      li.classList.add("overdue");
    } else if (days <= 3) {
      li.classList.add("due-soon");
    }

    const text = document.createElement("p");
    text.textContent = `${item.title} (${item.module}), ${item.priority} priority. ${timeText}`;

    const completeButton = makeButton(item.completed ? "Undo" : "Complete", item.title, () => {
      item.completed = !item.completed;
      saveAssignments();
      showAssignments();
    });

    const deleteButton = makeButton("Delete", item.title, () => {
      if (!confirm(`Delete "${item.title}"?`)) return;
      assignments = assignments.filter((other) => other !== item);
      saveAssignments();
      showAssignments();
    });

    li.append(text, completeButton, deleteButton);
    list.appendChild(li);
  }
}

// Run this when the form is submitted
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const module = document.getElementById("module").value.trim();
  const dueDate = document.getElementById("due-date").value;
  const priority = document.getElementById("priority").value;

  if (!title || !module || !dueDate) {
    message.textContent = "Please fill in every box.";
    return;
  }
  if (daysUntil(dueDate) < 0) {
    message.textContent = "The due date cannot be in the past.";
    return;
  }

  message.textContent = "";
  assignments.push({ title, module, dueDate, priority, completed: false });
  saveAssignments();
  showAssignments();
  form.reset();
});

// Show saved assignments when the page opens
showAssignments();
