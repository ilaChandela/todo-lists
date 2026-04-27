import { useState, memo } from "react";
import "./Todo.css";

const Todo = memo(({
  todo,
  todoListId,
  handleDeleteTodo,
  handleEditTodo,
  toggleTodo,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  return (
    <div className={`todo ${todo.completed ? "completed" : ""}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todoListId, todo.id)}
        />
        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => {
              setNewText(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (e.target.value.trim() !== "") {
                  handleEditTodo(todoListId, todo.id, newText);
                  setIsEditing(false);
                } else {
                  setIsEditing(false);
                }
              }
            }}
          />
        ) : (
          <p>{todo.text}</p>
        )}
      </div>

      <div className="todo-buttons">
        <button
          onClick={() => {
            if (isEditing) {
              handleEditTodo(todoListId, todo.id, newText);
            }
            setIsEditing(!isEditing);
          }}
        >
          {isEditing ? "save" : "edit"}
        </button>
        <button onClick={() => handleDeleteTodo(todoListId, todo.id)}>
          delete
        </button>
      </div>
    </div>
  );
});

export default Todo;
