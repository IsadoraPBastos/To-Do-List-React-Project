import { createContext, useState } from "react";

export const TodoContext = createContext({
  todos: [{ id: 0, text: "", status: "", difficulty: "" }],
  addTodo: (todoText, difficulty) => {},
  removeTodo: (id) => {},
  updateTodoStatus: (id, newStatus) => {},
});

const TodosContextProvider = (props) => {
  const [todos, setTodos] = useState([]);

  function addTodoHandler(todoText, difficulty) {
    setTodos((prevTodo) => {
      return prevTodo.concat({
        id: Date.now(),
        text: todoText,
        status: "created",
        difficulty,
      });
    });
  }

  function removeTodoHandler(id) {
    setTodos((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== id);
    });
  }

  function updateTodoStatusHandler(id, newStatus) {
    setTodos((prevTodo) =>
      prevTodo.map((todo) => {
        if (id === todo.id) {
          return { ...todo, status: newStatus };
        }
        return todo;
      }),
    );
  }

  const contextValue = {
    todos: todos,
    addTodo: addTodoHandler,
    removeTodo: removeTodoHandler,
    updateTodoStatus: updateTodoStatusHandler,
  };

  return (
    <TodoContext.Provider value={contextValue}>
      {props.children}
    </TodoContext.Provider>
  );
};

export default TodosContextProvider;
