var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

function createTaskElement(task) {
    var li = document.createElement("li");

    var span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) {
        span.classList.add("completed");
    }
    li.appendChild(span);

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";
    li.appendChild(deleteBtn);

    return li;
}

function saveTasks() {
    var tasks = Array.from(taskList.querySelectorAll("li")).map(function(item) {
        var span = item.querySelector("span");
        return {
            text: span.textContent,
            completed: span.classList.contains("completed")
        };
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    var inputValue = taskInput.value.trim();
    if (inputValue === "") return;

    taskList.appendChild(createTaskElement({
        text: inputValue,
        completed: false
    }));

    taskInput.value = "";
    saveTasks();
}

function handleTaskListClick(event) {
    if (event.target.classList.contains("deleteBtn")) {
        var card = event.target.closest("li");

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            card.remove();
            saveTasks();
            return;
        }

        card.classList.add("task-falling");

        card.addEventListener("animationend", function() {
            card.remove();
            saveTasks();
        }, { once: true });
    } else if (event.target.tagName === "SPAN") {
        event.target.classList.toggle("completed");
        saveTasks();
    }
}

function loadTasks() {
    var savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(function(task) {
        taskList.appendChild(createTaskElement(task));
    });
}

document.getElementById("addTaskBtn").addEventListener("click", addTask);
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") addTask();
});
taskList.addEventListener("click", handleTaskListClick);

window.addEventListener("load", loadTasks);