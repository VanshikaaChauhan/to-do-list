window.onload = function () {
  loadTasks();
};

function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem("tasks") || "[]");
}

function saveTasksToStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const tasks = getTasksFromStorage();
  tasks.push({ text: taskText, completed: false });
  saveTasksToStorage(tasks);

  input.value = "";
  loadTasks();
}

function loadTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const tasks = getTasksFromStorage();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.index = index;

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${task.text}</span>
      <span onclick="deleteTask(${index})">🗑️</span>
    `;

    // DRAG EVENTS
    li.addEventListener("dragstart", handleDragStart);
    li.addEventListener("dragover", handleDragOver);
    li.addEventListener("dragleave", handleDragLeave);
    li.addEventListener("drop", handleDrop);
    li.addEventListener("dragend", handleDragEnd);

    list.appendChild(li);
  });
}

function toggleComplete(index) {
  const tasks = getTasksFromStorage();
  tasks[index].completed = !tasks[index].completed;
  saveTasksToStorage(tasks);
  loadTasks();
}

function deleteTask(index) {
  const tasks = getTasksFromStorage();
  tasks.splice(index, 1);
  saveTasksToStorage(tasks);
  loadTasks();
}

// 🔀 DRAG & DROP HANDLERS
let draggedIndex = null;

function handleDragStart(e) {
  draggedIndex = +this.dataset.index;
  this.classList.add("dragging");
}

function handleDragOver(e) {
  e.preventDefault();
  this.classList.add("over");
}

function handleDragLeave() {
  this.classList.remove("over");
}

function handleDrop() {
  this.classList.remove("over");
  const droppedIndex = +this.dataset.index;

  if (draggedIndex === droppedIndex) return;

  const tasks = getTasksFromStorage();
  const draggedTask = tasks[draggedIndex];

  // Reorder
  tasks.splice(draggedIndex, 1);
  tasks.splice(droppedIndex, 0, draggedTask);

  saveTasksToStorage(tasks);
  loadTasks();
}

function handleDragEnd() {
  this.classList.remove("dragging");
}
