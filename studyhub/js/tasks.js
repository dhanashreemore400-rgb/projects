const form = document.getElementById("task-form");
const list = document.getElementById("tasks-list");
let tasks = readData(STORAGE_KEYS.tasks);

function renderTasks() {
  list.innerHTML = "";
  document.getElementById("task-count").textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
  if (!tasks.length) return showEmpty(list, "No tasks yet. Add one using the form above.");
  tasks.forEach(task => {
    const row = document.createElement("div");
    row.className = "data-row";
    row.innerHTML = `<input type="checkbox" aria-label="Mark complete" ${task.completed ? "checked" : ""}>
      <div class="data-main"><strong class="${task.completed ? "is-done" : ""}">${escapeHTML(task.name)}</strong>
      <div class="data-sub">${escapeHTML(task.subject || "General study")} · ${task.dueDate ? "Due " + formatDate(task.dueDate) : "No due date"}</div></div>
      <span class="badge ${task.priority === "High" ? "high" : ""}">${escapeHTML(task.priority)}</span>
      <div class="row-actions"><button class="small-btn edit">Edit</button><button class="small-btn danger delete">Delete</button></div>`;
    row.querySelector('input[type="checkbox"]').addEventListener("change", e => {
      task.completed = e.target.checked; save(); renderTasks();
    });
    row.querySelector(".edit").addEventListener("click", () => {
      const newName = prompt("Edit task name:", task.name);
      if (newName === null) return;
      if (!newName.trim()) return alert("Task name cannot be empty.");
      task.name = newName.trim(); save(); renderTasks();
    });
    row.querySelector(".delete").addEventListener("click", () => {
      if (confirm("Delete this task?")) { tasks = tasks.filter(item => item.id !== task.id); save(); renderTasks(); }
    });
    list.appendChild(row);
  });
}
function save() { writeData(STORAGE_KEYS.tasks, tasks); }
form.addEventListener("submit", e => {
  e.preventDefault();
  tasks.push({id: makeId(), name: document.getElementById("task-name").value.trim(),
    subject: document.getElementById("task-subject").value.trim(),
    dueDate: document.getElementById("task-date").value,
    priority: document.getElementById("task-priority").value, completed: false});
  save(); form.reset(); renderTasks();
});
renderTasks();
