import { useContext } from "react";
import { NewContext } from "./NewContext";

export default function ResetListButton() {
  const { todos, resetList } = useContext(NewContext);

  // Based on all items, not on the current filter.
  const isEmpty = !todos.some(todo => todo.onList);

  return (
    <button
      type="button"
      onClick={resetList}
      disabled={isEmpty}
      className="w-full py-3 mt-6 text-red-700 transition border border-red-700 rounded enabled:hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      Liste zurücksetzen
    </button>
  );
}
