

const STORAGE_KEY = "todos";


// ---------- Step 1 : Select HTML elements ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");



// ---------- Step 2 : Validation functions ----------
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.classList.add("invalid");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  input.classList.remove("invalid");
}


// ---------- Step 3 Create a task :  ----------
function createTodoItem(text, completed = false) {
  const li = document.createElement("li");

  if (completed === true) {
    li.classList.add("completed")
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;
  const button = document.createElement("button");
  button.className = "delete-btn";
  button.type = "button";
  button.textContent = "✕";


  li.append(checkbox, span, button);

  return li;
}


// ---------- Step 4 : Handle form submission ----------
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    showError("Veuillez saisir une tâche.");
    return;
  }

  hideError();
  list.appendChild(createTodoItem(text));
  input.value = "";
  input.focus();
  updateCounter();
  saveTodos();
});


// ---------- Step 5 : Complet or delete a task ----------
list.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updateCounter();
    saveTodos();
  }

});

list.addEventListener("change", (event) => {
  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle("completed", event.target.checked)
    updateCounter();
    saveTodos();
  }

});


// ---------- Step 6 : The counter  ----------
function updateCounter() {
  const remaining = list.querySelectorAll("li:not(.completed)").length;
  if (remaining === 0 || remaining === 1) {
    counter.textContent = remaining + " tâche restante";
  } else {
    counter.textContent = remaining + " tâche restantes";
  }
}


// ---------- Step 7 : Remove completed tasks ----------
clearBtn.addEventListener("click", () => {
  list.querySelectorAll("li.completed").forEach((li) => {
    li.remove();
  });

  updateCounter();
  saveTodos();
});


// ---------- Step 8 : localStorage (save) ----------
function saveTodos() {
  const todos = [];

  list.querySelectorAll("li").forEach((li) => {
    const text = li.querySelector(".todo-text").textContent;
    const completed = li.classList.contains("completed");

    todos.push({ text, completed });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return; // 

  try {
    const todos = JSON.parse(raw);
    todos.forEach((todo) => {
      const text = todo.text;
      const completed = todo.completed;
      const lis = createTodoItem(text, completed);
      list.appendChild(lis);
    });
  } catch (error) {
    console.error(error);
    localStorage.removeItem(STORAGE_KEY);
  }
}


// ---------- Step 9 (Bonus) ----------


// ----------  ----------
loadTodos();
updateCounter();