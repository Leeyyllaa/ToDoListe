import { useContext } from "react";
import { NewContext } from "./NewContext";

export default function TodoItem({ todo }) {
  const { setBought } = useContext(NewContext);

  return (
    <li className="px-2 py-4 border-b">
      <label className={`text-gray-600 ${todo.status ? "line-through" : ""}`}>
        <input
          type="checkbox"
          checked={todo.status}
          onChange={event => setBought(todo.id, event.target.checked)}
          className="mr-2"
        />
        {todo.name}
      </label>
    </li>
  );
}
