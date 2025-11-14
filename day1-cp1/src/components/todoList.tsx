import type { Todo } from "../type";
import "./TodoList.css";

interface TodoListProps {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

const TodoList = ({ todos, toggleTodo, deleteTodo }: TodoListProps) => {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <button
            onClick={() => toggleTodo(todo.id)}
            className={`todo-button ${todo.completed ? "completed" : ""}`}
          >
            {todo.text}
          </button>

          <button onClick={() => deleteTodo(todo.id)} className="delete-button">
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
