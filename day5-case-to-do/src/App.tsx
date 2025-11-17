console.log("APP RENDER");
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="text-2xl font-bold mb-4">ToDo App</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}

export default App;
