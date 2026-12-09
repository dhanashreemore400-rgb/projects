const tasks = readData(STORAGE_KEYS.tasks);
const assignments = readData(STORAGE_KEYS.assignments);
const sessions = readData(STORAGE_KEYS.sessions);
const completed = tasks.filter(task => task.completed).length;
const submitted = assignments.filter(item => item.status === "Submitted").length;
const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
document.getElementById("p-total").textContent = tasks.length;
document.getElementById("p-completed").textContent = completed;
document.getElementById("p-submitted").textContent = submitted;
document.getElementById("p-sessions").textContent = sessions.length;
document.getElementById("p-percent").textContent = percent + "%";
document.getElementById("p-bar").style.width = percent + "%";
document.getElementById("p-message").textContent = tasks.length
  ? `${completed} out of ${tasks.length} tasks completed. ${percent === 100 ? "Amazing work — everything is complete! 🎉" : "Keep taking it one step at a time."}`
  : "Add your first task to start tracking progress.";
