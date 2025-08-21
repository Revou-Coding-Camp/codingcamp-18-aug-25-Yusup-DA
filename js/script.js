console.log("Hello, World!");

let listTodo = [];

///Validate Form
function validateForm() {
    /// DOM Form
    const taskInput = document.getElementById("task-input");
    const dueDateInput = document.getElementById("due-date-input");

    if (taskInput.value === ''|| dueDateInput.value === '') {
        alert("Please enter a task.");
    } else {
        addTodo(taskInput.value, dueDateInput.value);
    }
}

/// Add a new Todo
function addTodo(task, dueDate) {
    listTodo.push({
        task: task,
        dueDate: dueDate
    });
    console.log("Task added:", task);
    console.log(listTodo);

    renderTodoList();
}

///Render the Todo List
function renderTodoList(){
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ''; // Clear the current list
   
    for (let i = 0; i < listTodo.length; i++) {
        taskList.innerHTML += `<li class="border-b py-2">${listTodo[i].task} - Due: ${listTodo[i].dueDate}</li>`;
    }
}

///Delete all
function deleteAll() {
    listTodo = [];
    renderTodoList();
}