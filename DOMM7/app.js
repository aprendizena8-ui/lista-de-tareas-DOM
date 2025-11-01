// Referencias
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const toggleTheme = document.getElementById('toggle-theme');

// Cargar tareas guardadas
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

// Agregar tarea
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({ text, completed: false });
  saveTasks();
  renderTasks();

  input.value = "";
});

// Renderizar tareas
function renderTasks() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const div = document.createElement('div');
    div.className = `task ${task.completed ? "completed" : ""}`;
    div.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button onclick="toggleComplete(${index})">✅</button>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    list.appendChild(div);
  });
}

// Marcar completada
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Editar tarea
function editTask(index) {
  const newText = prompt("Editar tarea:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

// Eliminar tarea
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Guardar en localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

//  Cambiar tema
toggleTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleTheme.textContent = document.body.classList.contains('dark')
    ? " Modo Claro"
    : " Modo Oscuro";
});
