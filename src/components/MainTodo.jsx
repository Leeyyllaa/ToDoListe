import { useState } from "react";
import CategoryList from "./CategoryList";
import FilterButtons from "./FilterButtons";
import ResetListButton from "./ResetListButton";
import TodoList from "./TodoList";
import UndoToast from "./UndoToast";

const VIEWS = [
  { id: "categories", label: "Kategorien" },
  { id: "list", label: "Einkaufsliste" },
];

export default function MainTodo() {
  const [view, setView] = useState("categories");

  return (
    <div className="bg-gray-100 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
      <div className="flex items-center justify-center min-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))]">
        <div className="w-full px-4 py-8 mx-auto shadow lg:w-2/4 bg-white">
          
          <div className="flex items-center mb-6">
            <h1 className="mr-6 text-4xl font-bold text-blue-600">
              Einkaufsliste | Leyla Azizi 🚀
            </h1>
          </div>

          {/* View switch */}
          <div className="flex mb-6 border-b">
            {VIEWS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={`flex-1 py-3 font-semibold border-b-2 transition ${
                  view === id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-blue-500"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {view === "categories" ? (
            <CategoryList />
          ) : (
            <>
              <FilterButtons />
              <TodoList />
              <ResetListButton />
            </>
          )}
        </div>
      </div>

      <UndoToast />
    </div>
  );
}
