import { useContext } from "react";
import { NewContext } from "./NewContext";

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
  });
}

export default function TodoItem({ todo }) {
  const { setBought, setOnList } = useContext(NewContext);
  const nameId = `name-${todo.id}`;

  return (
    <li className="flex items-center px-2 py-1 border-b">
      <label
        className={`flex-1 min-w-0 py-3 text-gray-600 break-words ${
          todo.status ? "line-through" : ""
        }`}
      >
        <input
          type="checkbox"
          checked={todo.status}
          onChange={event => setBought(todo.id, event.target.checked)}
          className="mr-2"
        />
        <span id={nameId}>{todo.name}</span>
      </label>

      {todo.addedAt !== null && (
        <span className="ml-2 text-xs text-gray-500">
          {formatDate(todo.addedAt)}
        </span>
      )}

      <button
        type="button"
        onClick={() => setOnList(todo.id, false)}
        aria-label="Von der Liste nehmen"
        aria-describedby={nameId}
        className="ml-1 text-2xl leading-none text-gray-500 rounded shrink-0 w-11 h-11 hover:text-red-700"
      >
        ×
      </button>
    </li>
  );
}
