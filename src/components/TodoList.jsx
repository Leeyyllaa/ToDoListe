import { useContext } from "react";
import TodoItem from "./TodoItem";
import { NewContext } from "./NewContext";

export default function TodoList() {
    let {listTodos} = useContext(NewContext)
    return (
        <ul className="list-reset">
            {listTodos.map((todo) => (
                <TodoItem key={todo.id}  todo={todo} />
            ))}
        </ul>
    );
}
