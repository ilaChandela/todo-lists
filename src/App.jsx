import { useReducer, useRef, useEffect, useCallback } from "react";
import TodoList from "./components/TodoList";
import { todoReducer, ACTIONS } from "./reducers/todoReducer";
import "./App.css";

function App() {

  const [todoLists, dispatch] = useReducer(todoReducer, [], () => {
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
    dispatch({type: ACTIONS.ADD_LIST, payload: todoList});
  }, []);

  const handleDeleteTodoList = useCallback((id) => {
    dispatch({type: ACTIONS.DELETE_LIST, payload: {id}});
  }, []);

  const handleEditTodoList = useCallback((id, newTitle) => {
    dispatch({type: ACTIONS.EDIT_LIST, payload: {id, title: newTitle}});
  }, []);

  const handleAddTodo = useCallback((todoListId, todo) => {
    dispatch({type: ACTIONS.ADD_TODO, payload: {listId: todoListId, todo}});
  }, []);

  const handleDeleteTodo = useCallback((todoListId, todoId) => {
    dispatch({type: ACTIONS.DELETE_TODO, payload: {listId: todoListId, todoId}});
  }, []);

  const handleEditTodo = useCallback((todoListId, todoId, newText) => {
    dispatch({type: ACTIONS.EDIT_TODO, payload: {listId: todoListId, todoId, text: newText}});
  }, []);

  const toggleTodo = useCallback((todoListId, todoId) => {
    dispatch({type: ACTIONS.TOGGLE_TODO, payload: {listId: todoListId, todoId}});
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
