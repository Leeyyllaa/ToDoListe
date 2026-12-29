import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

// eslint-disable-next-line react-refresh/only-export-components
export const NewContext = createContext();

export function AppDataProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(event) {
    if (event.key !== "Enter") return;

    const value = event.target.value.trim();
    if (!value) return;

    const newTodo = {
      id: uuidv4(),
      name: value,
      status: false,
    };

    setTodos(prev => [...prev, newTodo]);
    event.target.value = "";
  }

  function statusHandler(id) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, status: !todo.status }
          : todo
      )
    );
  }

  function removeTodoHandler(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }

  function changeHandler(id, newName) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, name: newName }
          : todo
      )
    );
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.status;
    if (filter === "completed") return todo.status;
    return true;
  });

  return (
    <NewContext.Provider
      value={{
        todos: filteredTodos,
        setFilter,
        filter,
        addTodo,
        statusHandler,
        removeTodoHandler,
        changeHandler,
      }}
    >
      {children}
    </NewContext.Provider>
  );
}