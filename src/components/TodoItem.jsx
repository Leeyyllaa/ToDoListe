import EditTodoIcon from "./EditTodoIcon";
import DeleteTodoIcon from "./DeleteTodoIcon";
import { useContext, useState } from "react";
import { NewContext } from "./NewContext";

export default function TodoItem({todo}) {
    let {changeHandler,statusHandler} = useContext(NewContext)
    
    let [editmode, setEditmode] = useState (false);
    function closeInput(event) {
        if (event.key === "Enter") {
            changeHandler(todo.id, event.target.value);
            setEditmode(false);
        }  
    }
      
    
    
return (
  <li className="relative flex items-center justify-between px-2 py-6 border-b">
    {editmode ? (
      <input
        onKeyDown={closeInput}
        defaultValue={todo.name}
        type="text"
        className="w-full px-2 py-3 border rounded outline-none border-grey-600"
      />
    ) : (
      <div className="w-full flex items-center justify-between">
        <div>
          <input
            type="checkbox"
            checked={todo.status}
            onChange={() => statusHandler(todo.id)}
          />
          <p
            className={`inline-block mt-1 ml-2 text-gray-600 ${
              todo.status ? "line-through" : ""
            }`}
          >
            {todo.name}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <EditTodoIcon setEditmode={setEditmode} todo={todo} />
          <DeleteTodoIcon todo={todo} />
        </div>
      </div>
    )}
  </li>
);
}
