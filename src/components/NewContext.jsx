import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { CATEGORIES, DEFAULT_CATEGORY } from "../categories";

// eslint-disable-next-line react-refresh/only-export-components
export const NewContext = createContext();

// Entries saved before categories existed only have id, name and status.
// They stay on the list; when they were added is unknown (null).
function migrateTodo(todo) {
  const migrated = { onList: true, addedAt: null, ...todo };
  const isKnown = CATEGORIES.some(category => category.id === todo.category);
  return isKnown ? migrated : { ...migrated, category: DEFAULT_CATEGORY };
}

export function AppDataProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored).map(migrateTodo) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function updateTodo(id, changes) {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, ...changes } : todo))
    );
  }

  function addTodo(name, category) {
    const trimmed = name.trim();
    if (!trimmed) return;

    const newTodo = {
      id: uuidv4(),
      name: trimmed,
      category,
      status: false,
      onList: true,
      addedAt: Date.now(),
    };

    setTodos(prev => [...prev, newTodo]);
  }

  function setBought(id, status) {
    updateTodo(id, { status });
  }

  // An item that is put on the list again has to be bought again.
  function setOnList(id, onList) {
    updateTodo(
      id,
      onList
        ? { onList, status: false, addedAt: Date.now() }
        : { onList, status: false }
    );
  }

  function removeTodoHandler(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }

  function changeHandler(id, newName) {
    const trimmed = newName.trim();
    if (!trimmed) return;

    updateTodo(id, { name: trimmed });
  }

  const listTodos = todos.filter(todo => {
    if (!todo.onList) return false;
    if (filter === "active") return !todo.status;
    if (filter === "completed") return todo.status;
    return true;
  });

  return (
    <NewContext.Provider
      value={{
        todos,
        listTodos,
        setFilter,
        filter,
        addTodo,
        setBought,
        setOnList,
        removeTodoHandler,
        changeHandler,
      }}
    >
      {children}
    </NewContext.Provider>
  );
}
