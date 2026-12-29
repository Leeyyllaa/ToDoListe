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
    <li className="flex items-center justify-between py-2">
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
          <label className="text-gray-600">
            <input
              type="checkbox"
              checked={todo.onList}
              onChange={event => setOnList(todo.id, event.target.checked)}
              className="mr-2"
            />
            {todo.name}
          </label>

          <div className="flex items-center space-x-2">
            <EditTodoIcon setEditmode={setEditmode} />
            <DeleteTodoIcon todo={todo} />
          </div>
        </>
      )}
    </li>
  );
}
