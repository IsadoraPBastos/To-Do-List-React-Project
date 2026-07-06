import { useContext, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { TodoContext } from "../store/todos-context";

const modalClasses =
  "m-auto p-8 fixed -top-1/5 w-lg max-h-5/6 border-none rounded-2xl shadow-2xl flex flex-col justify-between ease-out bg-[#16171d] backdrop:h-full backdrop:w-full backdrop:bg-gray-700/50 backdrop:fixed backdrop:top-0 backdrop:left-0";
const btnClasses =
  "p-1 px-2 rounded-md mt-5 mx-2 text-white text-md hover:cursor-pointer ";

export default function Modal({ title, children, onClose, isOpen, todoId }) {
  const todoCtx = useContext(TodoContext);

  const dialog = useRef();

  useEffect(() => {
    const modal = dialog.current;

    if (isOpen) {
      modal.showModal();
    } else {
      modal.close();
    }
  }, [isOpen]);

  function confirmTodoRemove() {
    todoCtx.removeTodo(todoId);
    onClose();
  }

  return createPortal(
    <dialog className={modalClasses} ref={dialog} onClose={onClose}>
      <h2 className="text-white">{title}</h2>
      {children}
      <div className="flex justify-end">
        <button
          onClick={onClose}
          className={btnClasses + "bg-gray-700 hover:bg-gray-800"}
        >
          Cancel
        </button>
        <button
          onClick={confirmTodoRemove}
          className={btnClasses + "bg-emerald-700 hover:bg-emerald-800"}
        >
          Confirm
        </button>
      </div>
    </dialog>,
    document.getElementById("modal"),
  );
}
