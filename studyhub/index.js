
// GET HTML ELEMENTS

const dateElement = document.getElementById("today-date");
const taskList = document.getElementById("task-list");
const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const addTaskButton = document.getElementById("add-task-btn");


// CHECK LOCAL STORAGE SUPPORT

if (typeof Storage === "undefined") {
    alert("Your browser does not support LocalStorage.");
}


// DISPLAY DATE

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// SAVE TASKS TO LOCAL STORAGE

function saveTasks() {

    const tasks = [];

    document.querySelectorAll(".task-item").forEach(task => {

        tasks.push({
            name: task.querySelector(".task-name").textContent,
            completed: task.querySelector("input").checked,
            tag: task.querySelector(".task-tag").textContent
        });

    });

    localStorage.setItem("studyhubTasks", JSON.stringify(tasks));
}


// UPDATE PROGRESS

function updateProgress() {

    const tasks = document.querySelectorAll(".task-item");

    const completed = document.querySelectorAll(
        ".task-item input:checked"
    );

    const total = tasks.length;
    const done = completed.length;

    const percentage = total === 0
        ? 0
        : Math.round((done / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = done;

    progressPercent.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";

    tasks.forEach(task => {

        const checkbox = task.querySelector("input");

        task.classList.toggle(
            "completed",
            checkbox.checked
        );

    });

    saveTasks();
}


// CREATE TASK ELEMENT

function createTask(task) {

    const label = document.createElement("label");
    label.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const customCheck = document.createElement("span");
    customCheck.className = "custom-check";

    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.name;

    const tag = document.createElement("span");
    tag.className = "task-tag";
    tag.textContent = task.tag || "New Task";

    label.append(
        checkbox,
        customCheck,
        name,
        tag
    );

    if (task.completed) {
        label.classList.add("completed");
    }

    taskList.appendChild(label);
}


// LOAD TASKS FROM LOCAL STORAGE

function loadTasks() {

    const savedTasks = localStorage.getItem("studyhubTasks");

    if (savedTasks !== null) {

        try {

            const tasks = JSON.parse(savedTasks);

            if (!Array.isArray(tasks)) {
                throw new Error("Invalid task data");
            }

            taskList.innerHTML = "";

            tasks.forEach(task => {

                if (
                    typeof task.name === "string" &&
                    typeof task.completed === "boolean"
                ) {
                    createTask(task);
                }

            });

        } catch (error) {

            console.error("Unable to load tasks:", error);
            alert("Saved tasks could not be loaded.");

        }

    }

    updateProgress();
}


// CHECK TASKS

taskList.addEventListener("change", function(event) {

    if (event.target.type === "checkbox") {
        updateProgress();
    }

});


// ADD NEW TASK

addTaskButton.addEventListener("click", function() {

    const taskName = prompt("Enter your new study task:");

    if (taskName && taskName.trim() !== "") {

        createTask({
            name: taskName.trim(),
            completed: false,
            tag: "New Task"
        });

        updateProgress();

    }

});


// START WEBSITE

loadTasks();

