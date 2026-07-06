import "./App.css";
import NewTodo from "./components/NewTodo";
import Todos from "./components/Todos";
import TodosContextProvider from "./store/todos-context";

function App() {
  return (
    <>
      <section id="center">
        <TodosContextProvider>
          <NewTodo />
          <Todos />
        </TodosContextProvider>
      </section>
    </>
  );
}

export default App;
