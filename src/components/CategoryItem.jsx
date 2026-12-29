import { useContext, useState } from "react";
import { NewContext } from "./NewContext";
import EditTodoIcon from "./EditTodoIcon";
import DeleteTodoIcon from "./DeleteTodoIcon";

export default function CategoryItem({ todo }) {
  const { changeHandler, setOnList } = useContext(NewContext);
  const [editmode, setEditmode] = useState(false);

  // An empty name is not saved, the old one stays.
  function closeInput(event) {
    if (event.key === "Enter") {
      changeHandler(todo.id, event.target.value);
      setEditmode(false);
    }
  }

  return (
    <li className="flex items-center justify-between">
      {editmode ? (
        <input
          onKeyDown={closeInput}
          defaultValue={todo.name}
          type="text"
          aria-label="Artikel bearbeiten"
          autoFocus
          className="w-full px-2 py-2 border rounded outline-none border-grey-600"
        />
      ) : (
        <>
          <label className="flex-1 min-w-0 py-2.5 text-gray-600 break-words">
            <input
              type="checkbox"
              checked={todo.onList}
              onChange={event => setOnList(todo.id, event.target.checked)}
              className="mr-2"
            />
            {todo.name}
          </label>

          <div className="flex items-center shrink-0">
            <EditTodoIcon todo={todo} setEditmode={setEditmode} />
            <DeleteTodoIcon todo={todo} />
          </div>
        </>
      )}
    </li>
  );
}
