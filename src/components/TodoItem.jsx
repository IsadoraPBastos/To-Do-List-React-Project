export default function TodoItem({
  todoText,
  onRemoveTodo,
  onCompleteTodo,
  onFailTodo,
  onGoingTodo,
  difficulty,
}) {
  let borderColor = "";
  if (difficulty === "difficult") {
    borderColor = "border-red-950";
  } else if (difficulty === "medium") {
    borderColor = "border-orange-400";
  } else if (difficulty === "easy") {
    borderColor = "border-emerald-400";
  }

  const btnClasses = "p-1 px-2 rounded-md m-1 hover:cursor-pointer ";

  return (
    <li
      className={`border-2 rounded-md text-white p-2 text-sm font-normal m-2 list-none ${borderColor}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center">
          <p className="line-clamp-3">{todoText}</p>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <div>
            {onGoingTodo && (
              <button
                onClick={onGoingTodo}
                className={btnClasses + "bg-indigo-700 hover:bg-indigo-600"}
              >
                Start
              </button>
            )}

            {onCompleteTodo && (
              <button
                onClick={onCompleteTodo}
                className={btnClasses + "bg-emerald-700 hover:bg-emerald-600"}
              >
                Done
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {onFailTodo && (
              <button
                onClick={onFailTodo}
                className={btnClasses + "bg-red-900 hover:bg-red-800"}
              >
                Fail
              </button>
            )}

            {onRemoveTodo && (
              <button
                onClick={onRemoveTodo}
                className={btnClasses + "bg-gray-300"}
              >
                🗑️
              </button>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
