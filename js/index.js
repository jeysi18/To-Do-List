const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const paletteColors = [
"#FADADD","#FFD6A5","#FDFFB6","#CAFFBF","#9BF6FF",
"#A0C4FF","#BDB2FF","#FFC6FF","#E2F0CB","#FFADAD",
"#D0F4DE","#F1C0E8","#CFBAF0","#A3C4F3","#FFCBF2"
];

let lastColor = "";

window.changeBackgroundColor = function () {
    let newColor;
    do {
        newColor = paletteColors[Math.floor(Math.random() * paletteColors.length)];
    } while (newColor === lastColor);

    document.body.style.background = newColor;
    lastColor = newColor;
};

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((taskText) => addTaskToDOM(taskText));
}

function addTaskToDOM(taskText) {
    const listItem = document.createElement("li");
    listItem.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "delete";

    deleteButton.addEventListener("click", () => {
        taskList.removeChild(listItem);
        removeTaskFromStorage(taskText);
    });

    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
}

function removeTaskFromStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter((task) => task !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskButton.addEventListener("click", () => {
    const task = taskInput.value.trim();

    if (task !== "") {
        addTaskToDOM(task);

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks.push(task);
        localStorage.setItem("tasks", JSON.stringify(tasks));

        taskInput.value = "";
    }
});

taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTaskButton.click();
    }
});

loadTasks(); 