import { useState, useRef, useEffect, useCallback } from "react";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todoLists, setTodoLists] = useState(() => {
    const storedData = localStorage.getItem("todoLists");
    return storedData ? JSON.parse(storedData) : [];
  });

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("todoLists", JSON.stringify(todoLists));
  }, [todoLists]);

  const handleSubmit = () => {
    if (inputRef.current.value.trim() !== "") {
      handleAddTodoList({
        id: crypto.randomUUID(),
        title: inputRef.current.value,
        todos: [],
      });
      inputRef.current.value = "";
    } else {
      alert("Please enter a todo list");
    }
  };

  const handleAddTodoList = useCallback((todoList) => {
    setTodoLists((prev) => [...prev, todoList]);
  }, []);

  const handleDeleteTodoList = useCallback((id) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.filter((todoList) => todoList.id !== id),
    );
  }, []);

  const handleEditTodoList = useCallback((id, newTitle) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.map((todoList) =>
        todoList.id === id ? { ...todoList, title: newTitle } : todoList,
      ),
    );
  }, []);

  const handleAddTodo = useCallback((todoListId, todo) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.map((todoList) =>
        todoList.id === todoListId
          ? { ...todoList, todos: [...todoList.todos, todo] }
          : todoList,
      ),
    );
  }, []);

  const handleDeleteTodo = useCallback((todoListId, todoId) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.map((todoList) =>
        todoList.id === todoListId
          ? {
              ...todoList,
              todos: todoList.todos.filter((todo) => todo.id !== todoId),
            }
          : todoList,
      ),
    );
  }, []);

  const handleEditTodo = useCallback((todoListId, todoId, newText) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.map((todoList) =>
        todoList.id === todoListId
          ? {
              ...todoList,
              todos: todoList.todos.map((todo) =>
                todo.id === todoId ? { ...todo, text: newText } : todo,
              ),
            }
          : todoList,
      ),
    );
  }, []);

  const toggleTodo = useCallback((todoListId, todoId) => {
    setTodoLists((prevTodoLists) =>
      prevTodoLists.map((todoList) =>
        todoList.id === todoListId
          ? {
              ...todoList,
              todos: todoList.todos.map((todo) =>
                todo.id === todoId
                  ? { ...todo, completed: !todo.completed }
                  : todo,
              ),
            }
          : todoList,
      ),
    );
  }, []);

  return (
    <div className="app-container">
      <div className="header">
        <h1>Todo Lists</h1>

        <div className="add-list-container">
          <input
            type="text"
            ref={inputRef}
            placeholder="Add Todo List"
            onClick={() => {
              inputRef.current.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
          />
          <button onClick={handleSubmit}>add</button>
        </div>
        <div>
          {todoLists.map((todoList) => (
            <TodoList
              key={todoList.id}
              todoList={todoList}
              handleDeleteTodoList={handleDeleteTodoList}
              handleEditTodoList={handleEditTodoList}
              handleAddTodo={handleAddTodo}
              handleDeleteTodo={handleDeleteTodo}
              handleEditTodo={handleEditTodo}
              toggleTodo={toggleTodo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
