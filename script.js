let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>

            <div class="actions">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>

                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push(input.value);

    saveTasks();
    displayTasks();

    input.value = "";
}

function editTask(index){

    let newTask = prompt("Edit Task:", tasks[index]);

    if(newTask !== null && newTask.trim() !== ""){

        tasks[index] = newTask;

        saveTasks();
        displayTasks();
    }
}

function deleteTask(index){

    if(confirm("Are you sure you want to delete this task?")){

        tasks.splice(index,1);

        saveTasks();
        displayTasks();
    }
}

displayTasks();