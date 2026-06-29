function addTask(){

    let taskInput = document.getElementById("taskInput");
    let taskValue = taskInput.value.trim();

    if(taskValue === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${taskValue}</span>
        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function deleteTask(button){
    button.parentElement.remove();
}

function deleteAllTasks(){
    document.getElementById("taskList").innerHTML = "";
}