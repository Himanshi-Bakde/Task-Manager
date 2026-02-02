let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((t, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span>${t.name}</span>
            <span class="status ${t.status}" onclick="changeStatus(${index})">
                ${t.status}
            </span>
            <button onclick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push({
        name: input.value,
        status: "pending"
    });

    input.value = "";
    showTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    showTasks();
}

function changeStatus(index) {
    if (tasks[index].status === "pending") {
        tasks[index].status = "progress";
    } else if (tasks[index].status === "progress") {
        tasks[index].status = "done";
    } else {
        tasks[index].status = "pending";
    }
    showTasks();
}

showTasks();
