import { useState } from "react";
import type { Todo } from "../types/todo";
import { useTodo } from "../hooks/useTodo";

export default function TodoItem({ todo }: { todo: Todo }) {
  const { updateTodo, toggleComplete, deleteTodo, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="flex justify-between items-center bg-white border p-3 rounded mt-2 shadow">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />

      {isEditing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border p-1 mx-2"
            disabled={loading}
          />
          <button
            className="bg-green-500 text-white px-3"
            onClick={handleUpdate}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span
            className={`flex-1 mx-3 ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>

          <button
            className="bg-yellow-500 text-white px-3 mr-2"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>

          <button
            className="bg-red-500 text-white px-3"
            onClick={() => deleteTodo(todo.id)}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}
