const STORAGE_KEY = "brujula.tasks.v1";
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const filterGroup = document.querySelector("#filter-group");
const clearCompletedButton = document.querySelector("#clear-completed");
const emptyState = document.querySelector("#empty-state");
const progressBar = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const progressPercent = document.querySelector("#progress-percent");
const progressMessage = document.querySelector("#progress-message");
const currentDate = document.querySelector("#current-date");

let tasks = loadTasks();
let activeFilter = "all";

/**
 * Loads and validates tasks saved in the browser's local storage.
 * @returns {Array<{id: string, text: string, completed: boolean}>}
 */
function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(savedTasks)
      ? savedTasks.filter(
          (task) =>
            task &&
            typeof task.id === "string" &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean",
        )
      : [];
  } catch (error) {
    console.error("No se pudieron cargar las tareas guardadas.", error);
    return [];
  }
}

/**
 * Saves the current task list in the browser's local storage.
 */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("No se pudieron guardar las tareas.", error);
    progressMessage.textContent =
      "No se pudieron guardar los cambios en este navegador.";
  }
}

/**
 * Displays today's date in the page header.
 */
function updateDate() {
  const formattedDate = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  currentDate.textContent =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
  currentDate.dateTime = new Date().toISOString().slice(0, 10);
}

/**
 * Returns tasks matching the currently selected filter.
 * @returns {Array<{id: string, text: string, completed: boolean}>}
 */
function getVisibleTasks() {
  if (activeFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (activeFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

/**
 * Creates the list item used to display a task.
 * @param {{id: string, text: string, completed: boolean}} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.completed ? " is-completed" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.className = "task-check";
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute(
    "aria-label",
    `Marcar "${task.text}" como ${task.completed ? "pendiente" : "completada"}`,
  );
  checkbox.addEventListener("change", () => {
    tasks = tasks.map((savedTask) =>
      savedTask.id === task.id
        ? { ...savedTask, completed: checkbox.checked }
        : savedTask,
    );
    saveTasks();
    renderTasks();
  });

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Eliminar "${task.text}"`);
  deleteButton.addEventListener("click", () => {
    tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
    saveTasks();
    renderTasks();
  });

  item.append(checkbox, text, deleteButton);
  return item;
}

/**
 * Updates the pending-task count, progress bar, and progress message.
 */
function updateProgress() {
  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;
  const pendingCount = totalCount - completedCount;
  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  taskCount.textContent = String(pendingCount);
  progressFill.style.width = `${percentage}%`;
  progressBar.setAttribute("aria-valuenow", String(percentage));
  progressLabel.textContent = `${completedCount} de ${totalCount} completadas`;
  progressPercent.textContent = `${percentage}%`;
  clearCompletedButton.disabled = completedCount === 0;

  if (totalCount > 0 && pendingCount === 0) {
    progressMessage.textContent = "¡Lo has conseguido! Has completado todo.";
  } else if (completedCount > 0) {
    progressMessage.textContent = "Buen trabajo. Cada tarea completada cuenta.";
  } else {
    progressMessage.textContent =
      "Cada paso cuenta. Empieza por una cosa pequeña.";
  }
}

/**
 * Renders the currently visible tasks and refreshes progress information.
 */
function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.replaceChildren(...visibleTasks.map(createTaskElement));
  emptyState.hidden = visibleTasks.length > 0;
  updateProgress();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    completed: false,
  });

  saveTasks();
  taskForm.reset();
  renderTasks();
  taskInput.focus();
});

filterGroup.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) {
    return;
  }

  activeFilter = button.dataset.filter;

  filterGroup.querySelectorAll("[data-filter]").forEach((filterButton) => {
    const isActive = filterButton === button;
    filterButton.classList.toggle("is-active", isActive);
    filterButton.setAttribute("aria-pressed", String(isActive));
  });

  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

updateDate();
renderTasks();
