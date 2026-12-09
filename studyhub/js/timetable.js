const form = document.getElementById("session-form");
const list = document.getElementById("timetable-list");
let sessions = readData(STORAGE_KEYS.sessions);
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

function renderSessions() {
  list.innerHTML = "";
  document.getElementById("session-count").textContent = `${sessions.length} session${sessions.length === 1 ? "" : "s"}`;
  if (!sessions.length) return showEmpty(list, "No study sessions yet. Add your first session above.");
  sessions.sort((a,b) => days.indexOf(a.day)-days.indexOf(b.day) || a.time.localeCompare(b.time));
  sessions.forEach(item => {
    const row = document.createElement("div");
    row.className = "data-row";
    row.innerHTML = `<div class="data-main"><strong>${escapeHTML(item.title)}</strong><div class="data-sub">${escapeHTML(item.day)} · ${escapeHTML(item.time)} · ${Number(item.duration)} minutes</div></div>
      <span class="badge">${escapeHTML(item.day)}</span><div class="row-actions"><button class="small-btn edit">Edit</button><button class="small-btn danger delete">Delete</button></div>`;
    row.querySelector(".edit").addEventListener("click", () => {
      const title = prompt("Edit session name:", item.title);
      if (title === null) return;
      if (!title.trim()) return alert("Session name cannot be empty.");
      item.title = title.trim(); save(); renderSessions();
    });
    row.querySelector(".delete").addEventListener("click", () => {
      if (confirm("Delete this study session?")) { sessions = sessions.filter(x => x.id !== item.id); save(); renderSessions(); }
    });
    list.appendChild(row);
  });
}
function save() { writeData(STORAGE_KEYS.sessions, sessions); }
form.addEventListener("submit", e => {
  e.preventDefault();
  sessions.push({id: makeId(), title: document.getElementById("session-title").value.trim(),
    day: document.getElementById("session-day").value,
    time: document.getElementById("session-time").value,
    duration: Number(document.getElementById("session-duration").value)});
  save(); form.reset(); document.getElementById("session-duration").value = 60; renderSessions();
});
renderSessions();
