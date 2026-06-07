"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

const savedTodos = localStorage.getItem("my_todos");
const todos = savedTodos ? JSON.parse(savedTodos) : [];

const errTodoNotFound = todoId => `Todo with id ${todoId} not found`;

const saveToLocalStorage = () => {
  localStorage.setItem("my_todos", JSON.stringify(todos));
};

const getNewTodoId = todos =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
  };
  todos.push(newTodo);
  saveToLocalStorage(); 
  return newTodo;
};

const completeTodoById = (todos, todoId) => {
  const todo = todos.find(todo => todo[todoKeys.id] === todoId);
  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  saveToLocalStorage(); 
  return todo;
};

const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex(todo => todo[todoKeys.id] === todoId);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(todoId));
    return todos;
  }
  todos.splice(todoIndex, 1);
  saveToLocalStorage();
  return todos;
};

const formElement = document.querySelector(".form");
const inputElement = document.querySelector(".input");
const todosContainer = document.querySelector(".todos");

const createTodoElement = (todo) => {
  const li = document.createElement("li");
  li.classList.add("todo");
  
  if (todo[todoKeys.is_completed]) {
    li.classList.add("todo--completed");
  }

  const textDiv = document.createElement("div");
  textDiv.classList.add("todo-text");
  textDiv.textContent = todo[todoKeys.text];

  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("todo-actions");

  const completeBtn = document.createElement("button");
  completeBtn.classList.add("button-complete", "button");
  completeBtn.innerHTML = "✔";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("button-delete", "button");
  deleteBtn.innerHTML = "✖";

  completeBtn.addEventListener("click", () => {
    completeTodoById(todos, todo[todoKeys.id]);
    li.classList.toggle("todo--completed");
  });

  deleteBtn.addEventListener("click", () => {
    deleteTodoById(todos, todo[todoKeys.id]);
    li.remove();
  });

  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(deleteBtn);
  li.appendChild(textDiv);
  li.appendChild(actionsDiv);

  return li;
};

const renderTodo = (todo) => {
  const todoHtmlElement = createTodoElement(todo);
  todosContainer.appendChild(todoHtmlElement);
};

todos.forEach(todo => renderTodo(todo));

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = inputElement.value.trim();

  if (text !== "") {
    const newTodoObj = createTodo(todos, text);
    renderTodo(newTodoObj);
    inputElement.value = "";
  }
});