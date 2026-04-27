export const ACTIONS = {
  ADD_LIST: "add-list",
  DELETE_LIST: "delete-list",
  EDIT_LIST: "edit-list",
  ADD_TODO: "add-todo",
  DELETE_TODO: "delete-todo",
  EDIT_TODO: "edit-todo",
  TOGGLE_TODO: "toggle-todo",
};

export function todoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_LIST:
      return [...state, action.payload];

    case ACTIONS.DELETE_LIST:
      return state.filter((list) => list.id !== action.payload.id);

    case ACTIONS.EDIT_LIST:
      return state.map((list) =>
        list.id === action.payload.id
          ? { ...list, title: action.payload.title }
          : list
      );

    case ACTIONS.ADD_TODO:
      return state.map((list) =>
        list.id === action.payload.listId
          ? { ...list, todos: [...list.todos, action.payload.todo] }
          : list
      );

    case ACTIONS.DELETE_TODO:
      return state.map((list) =>
        list.id === action.payload.listId
          ? {
              ...list,
              todos: list.todos.filter((todo) => todo.id !== action.payload.todoId),
            }
          : list
      );

    case ACTIONS.EDIT_TODO:
      return state.map((list) =>
        list.id === action.payload.listId
          ? {
              ...list,
              todos: list.todos.map((todo) =>
                todo.id === action.payload.todoId
                  ? { ...todo, text: action.payload.text }
                  : todo
              ),
            }
          : list
      );

    case ACTIONS.TOGGLE_TODO:
      return state.map((list) =>
        list.id === action.payload.listId
          ? {
              ...list,
              todos: list.todos.map((todo) =>
                todo.id === action.payload.todoId
                  ? { ...todo, completed: !todo.completed }
                  : todo
              ),
            }
          : list
      );

    default:
      return state;
  }
}
