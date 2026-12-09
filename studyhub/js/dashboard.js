const taskData = readData(STORAGE_KEYS.tasks);
const assignmentData = readData(STORAGE_KEYS.assignments);
const sessionData = readData(STORAGE_KEYS.sessions);

document.getElementById("today-date").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});

const doneCount = taskData.filter(task => task.completed).length;
const percent = taskData.length ? Math.round(doneCount / taskData.length * 100) : 0;
document.getElementById("total-tasks").textContent = taskData.length;
document.getElementById("completed-tasks").textContent = doneCount;
document.getElementById("total-assignments").textContent = assignmentData.length;
document.getElementById("total-sessions").textContent = sessionData.length;
document.getElementById("completion-label").textContent = percent + "%";
document.getElementById("completion-bar").style.width = percent + "%";

const taskContainer = document.getElementById("dashboard-tasks");
const pendingTasks = taskData.filter(task => !task.completed).slice(0, 5);
if (!pendingTasks.length) showEmpty(taskContainer, taskData.length ? "All tasks completed. Lovely work! ✨" : "No tasks yet. Add your first task.");
else pendingTasks.forEach(task => {
  const row = document.createElement("div");
  row.className = "task-row";
  row.innerHTML = `<input type="checkbox" aria-label="Complete task" ${task.completed ? "checked" : ""}><div class="row-title">${escapeHTML(task.name)}<div class="row-sub">${escapeHTML(task.subject || "General study")}</div></div><span class="badge">${escapeHTML(task.priority || "Normal")}</span>`;
  row.querySelector("input").addEventListener("change", () => {
    const all = readData(STORAGE_KEYS.tasks);
    const match = all.find(item => item.id === task.id);
    if (match) match.completed = row.querySelector("input").checked;
    writeData(STORAGE_KEYS.tasks, all);
    location.reload();
  });
  taskContainer.appendChild(row);
});

const assignmentContainer = document.getElementById("dashboard-assignments");
const upcoming = assignmentData.filter(item => item.status !== "Submitted")
  .sort((a,b) => (a.dueDate || "").localeCompare(b.dueDate || "")).slice(0,4);
if (!upcoming.length) showEmpty(assignmentContainer, "No upcoming assignments. You're all caught up!");
else upcoming.forEach(item => {
  const row = document.createElement("div");
  row.className = "data-row";
  row.innerHTML = `<div class="data-main"><strong>${escapeHTML(item.title)}</strong><div class="data-sub">${escapeHTML(item.subject || "General")} · Due ${formatDate(item.dueDate)}</div></div><span class="badge">${escapeHTML(item.status)}</span>`;
  assignmentContainer.appendChild(row);
});
