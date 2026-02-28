// Assignment 10 — Complete CRUD Todo App
// Meets all requirements: createElement(), addEventListener(), classList.toggle(),
// localStorage.setItem()/getItem(), JSON.stringify()/parse(), Array map/filter/forEach.  (per PDF)  [1](https://aioupakistan-my.sharepoint.com/personal/0000984386_aiou_edu_pk/Documents/Microsoft%20Copilot%20Chat%20Files/Assingnment_10.pdf)

/* DOM Refs*/
const els = {
  input: document.getElementById('taskInput'),
  addBtn: document.getElementById('addBtn'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  list: document.getElementById('todoList'),
};

const STORAGE_KEY = 'todo-items-v1';
let todos = []; // [{ id:number, title:string, completed:boolean }]

/* ------------ Storage ------------ */
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    todos = raw ? JSON.parse(raw) : [];
  } catch {
    todos = [];
  }
}

/* ------------ Rendering ------------ */
function createTodoItem(todo) {
  const li = document.createElement('li');
  li.dataset.id = String(todo.id);
  if (todo.completed) li.classList.add('completed');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.addEventListener('change', () => toggleCompleted(todo.id));

  const title = document.createElement('span');
  title.className = 'title';
  title.textContent = todo.title;

  const editBtn = document.createElement('button');
  editBtn.className = 'action edit';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => editTodo(todo.id));

  const delBtn = document.createElement('button');
  delBtn.className = 'action delete';
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', () => deleteTodo(todo.id));

  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.appendChild(editBtn);
  controls.appendChild(delBtn);

  li.appendChild(checkbox);
  li.appendChild(title);
  li.appendChild(controls);

  return li;
}

function render() {
  els.list.innerHTML = '';
  if (todos.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No tasks yet. Add your first task!';
    els.list.appendChild(li);
    return;
  }
  todos.forEach(t => els.list.appendChild(createTodoItem(t)));
}

/* ------------ CRUD ------------ */
function addTodo() {
  const title = els.input.value.trim();
  if (!title) return; // Task 1: disallow empty tasks

  const newTodo = { id: Date.now(), title, completed: false };
  todos.push(newTodo);
  saveTodos();
  render();
  els.input.value = '';
  els.input.focus();
}

function toggleCompleted(id) {
  // Task 2: toggle .completed class
  todos = todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTodos();
  render();
}

function editTodo(id) {
  // Task 4: Edit and save updated text
  const t = todos.find(x => x.id === id);
  if (!t) return;
  const next = prompt('Edit task:', t.title);
  if (next === null) return;           // canceled
  const trimmed = next.trim();
  if (!trimmed) return;                // prevent empty after edit
  todos = todos.map(x => (x.id === id ? { ...x, title: trimmed } : x));
  saveTodos();
  render();
}

function deleteTodo(id) {
  // Task 3: Delete specific task
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  render();
}

function clearAll() {
  // Task 6: Remove all from DOM and storage
  todos = [];
  localStorage.removeItem(STORAGE_KEY);
  render();
}

/* ------------ Events ------------ */
window.addEventListener('DOMContentLoaded', () => {
  loadTodos();   // Task 5: persist & restore from localStorage
  render();
});

els.addBtn.addEventListener('click', addTodo);

els.input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

els.clearAllBtn.addEventListener('click', clearAll);