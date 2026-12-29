// Find the HTML elements we need
const form = document.getElementById("assignment-form");
const message = document.getElementById("form-message");
const list = document.getElementById("assignment-list");
const emptyMessage = document.getElementById("empty-message");

// All assignments are kept in this array
let assignments = [];

// Work out how many days are left until a date
function daysUntil(dateText) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateText + "T00:00:00");
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
}

// Draw the list on the page
function showAssignments() {
  list.textContent = "";
  emptyMessage.hidden = assignments.length > 0;

  // Soonest deadline first
  assignments.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  for (const item of assignments) {
    const days = daysUntil(item.dueDate);
    const li = document.createElement("li");

    let timeText = days + " days left";
    if (days === 0) timeText = "Due today";
    if (days === 1) timeText = "1 day left";
    if (days < 0) timeText = "Overdue";

    if (days < 0) li.classList.add("overdue");
    else if (days <= 3) li.classList.add("due-soon");

    li.textContent = `${item.title} (${item.module}), ${item.priority} priority. ${timeText}`;
    list.appendChild(li);
  }
}

// Run this when the form is submitted
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page reloading

  const title = document.getElementById("title").value.trim();
  const module = document.getElementById("module").value.trim();
  const dueDate = document.getElementById("due-date").value;
  const priority = document.getElementById("priority").value;

  // Validation
  if (!title || !module || !dueDate) {
    message.textContent = "Please fill in every box.";
    return;
  }
  if (daysUntil(dueDate) < 0) {
    message.textContent = "The due date cannot be in the past.";
    return;
  }

  message.textContent = "";
  assignments.push({ title, module, dueDate, priority });
  showAssignments();
  form.reset();
});
