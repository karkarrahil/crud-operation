


// <li class="list-group-item todo-item">
//                 <span class="todo-text text-decoration-line-through text-muted">
//                     Complete assignment
//                 </span>
//                 <div>
//                     <button class="btn btn-success btn-sm">✔</button>
//                     <button class="btn btn-warning btn-sm">✏</button>
//                     <button class="btn btn-danger btn-sm">🗑</button>
//                 </div>
//             </li>


// addTodo is done

const form = document.getElementById('todoForm');
const todoValue = document.getElementById('todoInput')
const todoItemsList = document.getElementById('todoItemsList');

let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

form.addEventListener('submit', function (e) {
    e.preventDefault()
    const todoText = todoValue.value.trim();
    if (todoText) {
        addTodo(todoText);
        todoValue.value = '';
    }
})


function renderTodoList() {
    localStorage.setItem('todoList', JSON.stringify(todoList));
    const todoListHTML = todoList.map(todo => {
        return `<li class="list-group-item todo-item">
                    <span class="todo-text">${todo.toDoText}</span>
                    <div>
                        <button class="btn btn-success btn-sm">✔</button>
                        <button class="btn btn-warning btn-sm">✏</button>
                        <button class="btn btn-danger btn-sm" onClick="deleteTodo(${todo.id})">🗑</button>
                    </div>
                </li>`
    });
    todoItemsList.innerHTML = todoListHTML.join('');
}

function deleteTodo(id) {
    const findTOdoIndex = todoList.findIndex((ele) => ele.id === id)
    todoList.splice(findTOdoIndex, 1)
    renderTodoList()
}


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