


// addTodo is done
// Update is done
// delete is done

const form = document.getElementById('todoForm');
const todoValue = document.getElementById('todoInput')
const todoItemsList = document.getElementById('todoItemsList');
const addBtn = document.getElementById('addBtn')
const updateBtn = document.getElementById('updateBtn')

let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

form.addEventListener('submit', function (e) {
    e.preventDefault()
    const todoText = todoValue.value.trim();
    if (todoText && addBtn.innerText !== 'Update') {
        addTodo(todoText);
        todoValue.value = '';
    }
})


function renderTodoList() {
    localStorage.setItem('todoList', JSON.stringify(todoList));
    const todoListHTML = todoList.map(todo => {
        return `<li class="list-group-item todo-item">
                    <span class="todo-text ${todo.completed && 'text-decoration-line-through'}">${todo.toDoText}</span>
                    <div>
                        <button class="btn btn-success btn-sm" onClick="toggleComplete(${todo.id})">✔</button>
                        <button class="btn btn-warning btn-sm" onClick="editTask(${todo.id})">✏</button>
                        <button class="btn btn-danger btn-sm" onClick="deleteTodo(${todo.id})">🗑</button>
                    </div>
                </li>`
    });
    todoItemsList.innerHTML = todoListHTML.join('');
}

function toggleComplete(id) {
    const task = todoList.find((ele) => ele.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTodoList();
    }
}

function deleteTodo(id) {
    const findTOdoIndex = todoList.findIndex((ele) => ele.id === id)
    todoList.splice(findTOdoIndex, 1)
    renderTodoList()
}

let updateTaskId = null;

function editTask(id) {
    const task = todoList.find((ele) => ele.id === id);
    todoValue.value = task.toDoText;
    updateTaskId = id;

    addBtn.toggleAttribute('hidden')
    updateBtn.removeAttribute('hidden')

}

updateBtn.addEventListener('click', () => {
    const updatedTask = {
        id: updateTaskId,
        toDoText: todoValue.value,
        completed: todoList.find((ele) => ele.id === updateTaskId).completed,
    }

    todoList.splice(todoList.findIndex((ele) => ele.id === updateTaskId), 1, updatedTask)
    todoValue.value = '';
    addBtn.toggleAttribute('hidden')

    renderTodoList()

    updateBtn.setAttribute('hidden', true)

})


addBtn.addEventListener('click', () => {
    if (addBtn.innerText == 'Update') {
        addBtn.innerText = "Add"
    }
})




function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        toDoText: text,
        completed: false,
    }
    todoList.push(newTodo);
    renderTodoList()
}

renderTodoList();