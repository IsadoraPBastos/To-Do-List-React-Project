import { useContext, useState } from "react";
import { TodoContext } from "../store/todos-context";

export default function NewTodo() {
  const todoCtx = useContext(TodoContext);

  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    if (data.todoText.trim() == "") {
      return setError(true);
    }

    setError(false);
    todoCtx.addTodo(data.todoText, data.difficulty);

    e.target.reset();
  }

  return (
    <>
      <h2 className="m-5 mt-8">Insert a new To-Do</h2>
      {error && (
        <p className="text-red-400 animate-pulse">
          Please insert a valid name for your to-do.
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="todoText"
          placeholder="Type your to-do"
          className="bg-white rounded-md text-gray-800 p-1 px-2 m-2 text-sm"
        />
        <select
          name="difficulty"
          className="bg-gray-600 text-gray-300 p-1 px-3 rounded-md m-2 text-sm hover:cursor-pointer"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="difficult">Difficult</option>
        </select>
        <button className="bg-slate-700 p-3 px-5 m-2 mx-5 rounded-md text-sm font-bold hover:cursor-pointer">
          Add Todo
        </button>
      </form>
    </>
  );
}
