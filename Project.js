// Button aur inputs ki sahi IDs use karo
let addBtn = document.querySelector(".click");

addBtn.onclick = function(e) {
    e.preventDefault();

    let title = document.getElementById("tasktitle").value;
    let desc = document.getElementById("textdes").value;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({title, desc});
    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();
};

// Page load pe tasks dikhao
window.onload = function() {
    showTasks();
};

function showTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((t, index) => {
        let card = document.createElement("div");
        card.innerHTML =
            "<h4>" + t.title + "</h4>" +
            "<p>" + t.desc + "</p>" +
            "<button onclick='deleteTask(" + index + ")'>Delete</button>";

        taskList.appendChild(card);
    });
}

function deleteTask(index){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    showTasks();
}

