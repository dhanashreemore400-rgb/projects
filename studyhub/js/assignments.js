const form = document.getElementById("assignment-form");
const list = document.getElementById("assignments-list");
let assignments = readData(STORAGE_KEYS.assignments);

function renderAssignments() {
  list.innerHTML = "";
  document.getElementById("assignment-count").textContent = `${assignments.length} assignment${assignments.length === 1 ? "" : "s"}`;
  if (!assignments.length) return showEmpty(list, "No assignments yet. Add your first deadline above.");
  assignments.sort((a,b) => (a.dueDate || "").localeCompare(b.dueDate || ""));
  assignments.forEach(item => {
    const row = document.createElement("div");
    row.className = "data-row";
    const statusClass = item.status === "Submitted" ? "submitted" : item.status === "In progress" ? "in-progress" : "";
    row.innerHTML = `<div class="data-main"><strong>${escapeHTML(item.title)}</strong><div class="data-sub">${escapeHTML(item.subject || "General")} · Due ${formatDate(item.dueDate)}</div></div>
      <select class="status-select" aria-label="Assignment status"><option ${item.status==="Not started"?"selected":""}>Not started</option><option ${item.status==="In progress"?"selected":""}>In progress</option><option ${item.status==="Submitted"?"selected":""}>Submitted</option></select>
      <div class="row-actions"><button class="small-btn edit">Edit</button><button class="small-btn danger delete">Delete</button></div>`;
    const select = row.querySelector("select");
    select.className = `field-select badge ${statusClass}`;
    select.addEventListener("change", () => { item.status = select.value; save(); renderAssignments(); });
    row.querySelector(".edit").addEventListener("click", () => {
      const title = prompt("Edit assignment title:", item.title);
      if (title === null) return;
      if (!title.trim()) return alert("Title cannot be empty.");
      item.title = title.trim(); save(); renderAssignments();
    });
    row.querySelector(".delete").addEventListener("click", () => {
      if (confirm("Delete this assignment?")) { assignments = assignments.filter(x => x.id !== item.id); save(); renderAssignments(); }
    });
    list.appendChild(row);
  });
}
function save() { writeData(STORAGE_KEYS.assignments, assignments); }
form.addEventListener("submit", e => {
  e.preventDefault();
  assignments.push({id: makeId(), title: document.getElementById("assignment-title").value.trim(),
    subject: document.getElementById("assignment-subject").value.trim(),
    dueDate: document.getElementById("assignment-date").value,
    status: document.getElementById("assignment-status").value});
  save(); form.reset(); renderAssignments();
});
renderAssignments();
