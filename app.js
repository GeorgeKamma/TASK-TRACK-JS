// app.js - Task Tracker logic
// Features: add, edit, delete, complete, localStorage persistence, Enter-key support

const taskInput = document.getElementById('taskinput');
const addBtn = document.getElementById('addtaskbtn');
const taskList = document.getElementById('tasklist');

let tasks = [];

// Load tasks from localStorage
function loadTasks() {
  try {
    const raw = localStorage.getItem('tasks');
    tasks = raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to load tasks from storage', e);
    tasks = [];
  }
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Create a DOM node for a task
function createTaskElement(task) {
  const item = document.createElement('div');
  item.className = 'taskitem';

  const left = document.createElement('div');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = !!task.completed;
  checkbox.setAttribute('aria-label', 'Mark task complete');

  const span = document.createElement('span');
  span.textContent = task.text;
  if (task.completed) span.classList.add('completed');

  left.appendChild(checkbox);
  left.appendChild(span);

  const right = document.createElement('div');

  const editBtn = document.createElement('button');
  editBtn.className = 'edit';
  editBtn.textContent = 'Edit';

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete';
  deleteBtn.textContent = 'Delete';

  right.appendChild(editBtn);
  right.appendChild(deleteBtn);

  item.appendChild(left);
  item.appendChild(right);

  // Events
  checkbox.addEventListener('change', () => {
    task.completed = checkbox.checked;
    if (task.completed) span.classList.add('completed');
    else span.classList.remove('completed');
    saveTasks();
  });

  // Edit: inline edit (toggle to input) for a better UX
  editBtn.addEventListener('click', () => {
    // If already editing, ignore
    if (item.querySelector('input[type="text"]')) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.value = task.text;
    input.style.padding = '6px';
    input.style.marginRight = '6px';
    input.style.width = '220px';

    // Replace span with input
    left.replaceChild(input, span);
    input.focus();
    editBtn.textContent = 'Save';

    function saveEdit() {
      const newVal = input.value.trim();
      if (newVal === '') {
        // Do not allow empty task - restore original
        left.replaceChild(span, input);
        editBtn.textContent = 'Edit';
        return;
      }
      task.text = newVal;
      span.textContent = newVal;
      left.replaceChild(span, input);
      editBtn.textContent = 'Edit';
      saveTasks();
    }

    function cancelEdit() {
      left.replaceChild(span, input);
      editBtn.textContent = 'Edit';
    }

    // Save on button click
    const onClick = () => saveEdit();
    editBtn.addEventListener('click', onClick, { once: true });

    // Save on Enter, cancel on Escape
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveEdit();
      if (e.key === 'Escape') cancelEdit();
    });
  });

  // Delete
  deleteBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => t.id !== task.id);
    saveTasks();
    renderTasks();
  });

  return item;
}

// Render the list from tasks array
function renderTasks() {
  // Clear existing content (removes the static example task in index.html)
  taskList.innerHTML = '';

  if (!tasks.length) {
    const p = document.createElement('p');
    p.style.textAlign = 'center';
    p.style.color = '#666';
    p.textContent = 'No tasks yet. Add one above!';
    taskList.appendChild(p);
    return;
  }

  tasks.forEach(task => {
    const el = createTaskElement(task);
    taskList.appendChild(el);
  });
}

// Add a new task (from input)
function addTaskFromInput() {
  const text = taskInput.value.trim();
  if (!text) return; // ignore empties

  const task = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2,8),
    text,
    completed: false,
  };
  tasks.unshift(task); // put newest on top
  saveTasks();
  renderTasks();
  taskInput.value = '';
  taskInput.focus();
}

// Event bindings
addBtn.addEventListener('click', addTaskFromInput);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTaskFromInput();
});

// Initialize
loadTasks();
renderTasks();

// Expose simple API for debugging in console
window.__tasks = tasks;
let task = [
    {task: "Teach", completed: false},
    {task:"Do my assignmrnt",completed: false},
]


console.log(before)
function addtask(newtask){
      task.push(newtask)
        
}


addtask()


console.log("TASK:", task     )