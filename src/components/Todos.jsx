import { useContext, useState } from "react";

import TodoItem from "./TodoItem";
import { TodoContext } from "../store/todos-context";
import Modal from "./Modal";
import SortButton from "./SortButton";

const tableClasses = "p-4 lg:p-9 text-white";

export default function Todos() {
  const todoCtx = useContext(TodoContext);

  const [sortOrder, setSortOrder] = useState("oldest");
  const [todoToRemove, setTodoToRemove] = useState(null);

  function removeTodoHandler(id) {
    setTodoToRemove(id);
  }

  function closeModal() {
    setTodoToRemove(null);
  }

  const difficultyOrder = {
    easy: 1,
    medium: 2,
    difficult: 3,
  };

  const sortedTodos = [...todoCtx.todos].sort((a, b) => {
    switch (sortOrder) {
      case "newest":
        return b.id - a.id;
      case "oldest":
        return a.id - b.id;
      case "easy-first":
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case "hard-first":
        return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
      default:
        return 0;
    }
  });

  const filteredStatus = {
    "just-created": sortedTodos.filter((todo) => todo.status === "created"),
    "on-going": sortedTodos.filter((todo) => todo.status === "on going"),
    "todo-completed": sortedTodos.filter((todo) => todo.status === "completed"),
    "todo-failed": sortedTodos.filter((todo) => todo.status === "failed"),
  };

  const todosIsEmpty = todoCtx.todos.length === 0;

  return (
    <>
      {todoToRemove && (
        <Modal
          title="Remove To-Do"
          onClose={closeModal}
          isOpen={todoToRemove !== null}
          todoId={todoToRemove}
        >
          <p className="text-white">
            You want to proceed and remove this to-do?
          </p>
          {sortedTodos
            .filter((todo) => todo.id === todoToRemove)
            .map((todo) => (
              <TodoItem
                key={todo.id}
                todoText={todo.text}
                difficulty={todo.difficulty}
              />
            ))}
        </Modal>
      )}

      <h3 className="underline font-bold">To-dos</h3>
      {todosIsEmpty && <h3 className="font-bold">Insert your first To-Do.</h3>}
      {!todosIsEmpty && (
        <>
          <div>
            <h2 className="m-3">Sort by:</h2>
            <SortButton sortOrder={() => setSortOrder("newest")}>
              Newest
            </SortButton>
            <SortButton sortOrder={() => setSortOrder("oldest")}>
              Oldest
            </SortButton>
            <SortButton sortOrder={() => setSortOrder("easy-first")}>
              Easy → Difficult
            </SortButton>
            <SortButton sortOrder={() => setSortOrder("hard-first")}>
              Difficult → Easy
            </SortButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-start gap-4 w-19/20">
            <div className="bg-gray-600 rounded-xl p-4">
              <p className={tableClasses}>On Going</p>
              <ul>
                {filteredStatus["on-going"].map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todoText={todo.text}
                    difficulty={todo.difficulty}
                    onCompleteTodo={() =>
                      todoCtx.updateTodoStatus(todo.id, "completed")
                    }
                    onFailTodo={() =>
                      todoCtx.updateTodoStatus(todo.id, "failed")
                    }
                    onRemoveTodo={() => removeTodoHandler(todo.id)}
                  />
                ))}
              </ul>
            </div>

            <div className="bg-gray-600 rounded-xl p-4">
              <p className={tableClasses}>Completed</p>
              <ul className="space-y-3">
                {filteredStatus["todo-completed"].map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todoText={todo.text}
                    difficulty={todo.difficulty}
                    onGoingTodo={() =>
                      todoCtx.updateTodoStatus(todo.id, "on going")
                    }
                    onRemoveTodo={() => removeTodoHandler(todo.id)}
                  />
                ))}
              </ul>
            </div>

            <div className="bg-gray-600 rounded-xl p-4">
              <p className={tableClasses}>Failed</p>
              <ul className="space-y-3">
                {filteredStatus["todo-failed"].map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todoText={todo.text}
                    difficulty={todo.difficulty}
                    onGoingTodo={() =>
                      todoCtx.updateTodoStatus(todo.id, "on going")
                    }
                    onRemoveTodo={() => removeTodoHandler(todo.id)}
                  />
                ))}
              </ul>
            </div>

            <div className="bg-gray-600 rounded-xl p-4">
              <p className={tableClasses}>Created To-dos</p>
              <ul className="space-y-3">
                {filteredStatus["just-created"].map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todoText={todo.text}
                    difficulty={todo.difficulty}
                    onGoingTodo={() =>
                      todoCtx.updateTodoStatus(todo.id, "on going")
                    }
                    onRemoveTodo={() => removeTodoHandler(todo.id)}
                  />
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}
