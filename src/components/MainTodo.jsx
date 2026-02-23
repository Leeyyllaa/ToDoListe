// import { useContext } from "react";
import TodoList from "./TodoList";
import { useContext } from "react";
import { NewContext } from "./NewContext";
import FilterButtons from "./FilterButtons";

export default function MainTodo() {
  const { addTodo, setFilter, filter } = useContext(NewContext);

  return (
    <div className="bg-gray-100">
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full px-4 py-8 mx-auto shadow lg:w-2/4 bg-white">
          
          <div className="flex items-center mb-6">
            <h1 className="mr-6 text-4xl font-bold text-blue-600">
              To-Do Project | Leyla Azizi 🚀
            </h1>
          </div>

          {/* Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="What needs to be done today?"
              onKeyDown={addTodo}
              className="w-full px-2 py-3 border rounded outline-none border-grey-600"
            />
          </div>

          {/* Filter Buttons */}
          <FilterButtons />

          {/* Todo List */}
          <TodoList />
        </div>
      </div>
    </div>
  );
}