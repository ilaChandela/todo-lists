import Todo from "./Todo";
import { useState } from "react";
import "./TodoList.css";

function TodoList({
  todoList,
  handleDeleteTodoList,
  handleEditTodoList,
  handleAddTodo,
  handleDeleteTodo,
  handleEditTodo,
  toggleTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todoList.title); 

  const submitTask = (e) => {
    if (e.target.value.trim() !== "") {
              handleAddTodo(todoList.id, {
                id: crypto.randomUUID(),
                text: e.target.value,
                completed: false,
              });
              e.target.value = "";
            } else {
              alert("Please enter a task");
            }
  }

  const editTodoList = (e) => {
    if (e.key === "Enter") {
                if (e.target.value.trim() !== "") {
                  handleEditTodoList(todoList.id, newTitle);
                  setIsEditing(false);
                } else {
                  setIsEditing(false);
                }
              }
  }

  return (
    <div className="todo-list">
      <div className="todo-list-header">
        {isEditing ? (
          <input
            type="text"
            defaultValue={newTitle}
            onChange={(e) => {
              setNewTitle(e.target.value);
            }}
            onKeyDown={(e) => editTodoList(e)}
          />
        ) : (
          <p>{todoList.title}</p>
        )}
        <div className="todo-list-header-buttons">
          <button
            onClick={() => {
              if (isEditing) {
                handleEditTodoList(todoList.id, newTitle);
              }
              setIsEditing(!isEditing);
            }}
          >
            {isEditing ? "save" : "edit"}
          </button>
          <button onClick={() => handleDeleteTodoList(todoList.id)}>
            delete
          </button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Add Task"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            submitTask(e);
          }
        }}
      />

      <div className="todos">
        {todoList.todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            todoListId={todoList.id}
            handleDeleteTodo={handleDeleteTodo}
            handleEditTodo={handleEditTodo}
            toggleTodo={toggleTodo}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;
