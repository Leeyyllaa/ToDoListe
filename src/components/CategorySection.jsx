import { useContext, useState } from "react";
import { NewContext } from "./NewContext";
import CategoryItem from "./CategoryItem";

export default function CategorySection({ category }) {
  const { todos, addTodo } = useContext(NewContext);
  const [open, setOpen] = useState(false);

  const items = todos.filter(todo => todo.category === category.id);

  function submitHandler(event) {
    event.preventDefault();

    const input = event.currentTarget.elements.name;
    if (!input.value.trim()) return;

    addTodo(input.value, category.id);
    input.value = "";
  }

  return (
    <li className="border-b">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-2 py-4 text-lg font-semibold text-left text-gray-700 hover:text-blue-600"
      >
        {category.label}
        <span aria-hidden="true">{open ? "▾" : "▸"}</span>
      </button>

      {open && (
        <div className="px-2 pb-4">
          <ul>
            {items.map(todo => (
              <CategoryItem key={todo.id} todo={todo} />
            ))}
          </ul>

          <form onSubmit={submitHandler} className="flex mt-3 space-x-2">
            <input
              type="text"
              name="name"
              placeholder="Neuer Artikel"
              aria-label={`Neuer Artikel in ${category.label}`}
              autoComplete="off"
              className="w-full px-2 py-2 border rounded outline-none border-grey-600"
            />
            <button
              type="submit"
              className="px-4 py-2 text-white transition bg-blue-600 rounded hover:bg-blue-500"
            >
              Hinzufügen
            </button>
          </form>
        </div>
      )}
    </li>
  );
}
