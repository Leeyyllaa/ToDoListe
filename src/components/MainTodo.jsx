// import { useContext } from "react";
import TodoList from "./TodoList";
import { useContext } from "react";
import { NewContext } from "./NewContext";
import FilterButtons from "./FilterButtons";

export default function MainTodo() {
  const { addTodo } = useContext(NewContext);

  function submitHandler(event) {
    event.preventDefault();

    const input = event.currentTarget.elements.name;
    const name = input.value.trim();
    if (!name) return;

    addTodo(name);
    input.value = "";
  }

  return (
    <div className="bg-gray-100">
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full px-4 py-8 mx-auto shadow lg:w-2/4 bg-white">
          
          <div className="flex items-center mb-6">
            <h1 className="mr-6 text-4xl font-bold text-blue-600">
              Einkaufsliste | Leyla Azizi 🚀
            </h1>
          </div>

          {/* Input */}
          <form onSubmit={submitHandler} className="flex space-x-2">
            <input
              type="text"
              name="name"
              placeholder="Was möchtest du einkaufen?"
              autoComplete="off"
              className="w-full px-2 py-3 border rounded outline-none border-grey-600"
            />
            <button
              type="submit"
              className="px-4 py-3 text-white transition bg-blue-600 rounded hover:bg-blue-500"
            >
              Hinzufügen
            </button>
          </form>

          {/* Filter Buttons */}
          <FilterButtons />

          {/* Todo List */}
          <TodoList />
        </div>
      </div>
    </div>
  );
}