const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');

// 1. Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px;">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTask(${index})">
                <span>${task.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
        `;
        todoList.appendChild(li);
    });
    updateStats();
}

// 2. Core Functions
todoForm.onsubmit = (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        todoInput.value = '';
        saveAndRender();
    }
};

window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

window.deleteTask = (index) => {
    tasks.splice(index, 1);
    saveAndRender();
};

function updateStats() {
    const remaining = tasks.filter(t => !t.completed).length;
    itemsLeft.innerText = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

document.getElementById('clear-completed').onclick = () => {
    tasks = tasks.filter(t => !t.completed);
    saveAndRender();
};

// 3. Initialize
document.getElementById('date-display').innerText = new Date().toDateString();
renderTasks();
