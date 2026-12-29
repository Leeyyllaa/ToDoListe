import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { CATEGORIES, DEFAULT_CATEGORY } from "../categories";
import { STARTER_ITEMS } from "../starterItems";

const TODOS_KEY = "todos";
const STARTER_KEY = "starterItemsAdded";
const UNDO_DURATION = 6000;

// eslint-disable-next-line react-refresh/only-export-components
export const NewContext = createContext();

// Entries saved before categories existed only have id, name and status.
// They stay on the list; when they were added is unknown (null).
function migrateTodo(todo) {
  const migrated = { onList: true, addedAt: null, ...todo };
  const isKnown = CATEGORIES.some(category => category.id === todo.category);
  return isKnown ? migrated : { ...migrated, category: DEFAULT_CATEGORY };
}

const normalizeName = name => name.trim().toLowerCase();

function addStarterItems(todos) {
  const existing = new Set(todos.map(todo => normalizeName(todo.name)));

  const starters = Object.entries(STARTER_ITEMS).flatMap(([category, names]) =>
    names
      .filter(name => !existing.has(normalizeName(name)))
      .map(name => ({
        id: uuidv4(),
        name,
        category,
        status: false,
        onList: false,
        addedAt: null,
      }))
  );

  return [...todos, ...starters];
}

function loadTodos() {
  const stored = localStorage.getItem(TODOS_KEY);
  const todos = stored ? JSON.parse(stored).map(migrateTodo) : [];
  return localStorage.getItem(STARTER_KEY) ? todos : addStarterItems(todos);
}

export function AppDataProvider({ children }) {
  const [todos, setTodos] = useState(loadTodos);

  const [filter, setFilter] = useState("all");

  // Items that were on the list at the last reset (id -> item), or null.
  const [resetItems, setResetItems] = useState(null);

  useEffect(() => {
    if (!resetItems) return;
    const timer = setTimeout(() => setResetItems(null), UNDO_DURATION);
    return () => clearTimeout(timer);
  }, [resetItems]);

  useEffect(() => {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
    // Set only once the starter items are saved, so deleted ones stay deleted.
    localStorage.setItem(STARTER_KEY, "true");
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

  function resetList() {
    setResetItems(
      new Map(todos.filter(todo => todo.onList).map(todo => [todo.id, todo]))
    );
    setTodos(prev =>
      prev.map(todo => ({ ...todo, onList: false, status: false }))
    );
  }

  // Restores only the list fields, so renamed, new and deleted items stay as they
  // are. A changed addedAt means the item was put on the list again after the
  // reset; then the newer state wins.
  function undoReset() {
    setTodos(prev =>
      prev.map(todo => {
        const before = resetItems.get(todo.id);
        if (!before || todo.addedAt !== before.addedAt) return todo;
        return { ...todo, onList: true, status: before.status };
      })
    );
    setResetItems(null);
  }

  function removeTodoHandler(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }

  function changeHandler(id, newName) {
    const trimmed = newName.trim();
    if (!trimmed) return;

    updateTodo(id, { name: trimmed });
  }

  // Newest first; items without a date (null) go last.
  const listTodos = todos
    .filter(todo => {
      if (!todo.onList) return false;
      if (filter === "active") return !todo.status;
      if (filter === "completed") return todo.status;
      return true;
    })
    .sort((a, b) => (b.addedAt ?? 0) - (a.addedAt ?? 0));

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
        resetList,
        canUndoReset: resetItems !== null,
        undoReset,
        removeTodoHandler,
        changeHandler,
      }}
    >
      {children}
    </NewContext.Provider>
  );
}
