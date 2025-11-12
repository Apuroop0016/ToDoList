const inputBox = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

function addTask() {
    if(inputBox.value === '') {
        alert("Enter your Task..");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        taskList.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

taskList.addEventListener("click", function(event) {
    if(event.target.tagName === "LI") {
        event.target.classList.toggle("checked");
        saveData();
    }
    else if(event.target.tagName === "SPAN") {
        event.target.parentElement.remove();
        saveData();
    }
});

function saveData() {
    localStorage.setItem("data", taskList.innerHTML);
}

function storedData() {
    taskList.innerHTML = localStorage.getItem("data");
}
storedData();