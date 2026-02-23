import { useContext } from "react";
import { NewContext } from "./NewContext";
export default function FilterButtons() {
  const { setFilter, filter } = useContext(NewContext);

  return (
    <div className="flex justify-center space-x-4 my-6">
      
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-1 rounded transition ${
          filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 hover:bg-blue-500 hover:text-white"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-4 py-1 rounded transition ${
          filter === "active"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 hover:bg-blue-500 hover:text-white"
        }`}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-1 rounded transition ${
          filter === "completed"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 hover:bg-blue-500 hover:text-white"
        }`}
      >
        Completed
      </button>

    </div>
  );
}