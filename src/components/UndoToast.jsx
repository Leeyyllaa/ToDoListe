import { useContext } from "react";
import { NewContext } from "./NewContext";

export default function UndoToast() {
  const { canUndoReset, undoReset } = useContext(NewContext);

  // The status element is always there so that screen readers announce the text.
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] flex justify-center px-4 pointer-events-none"
    >
      {canUndoReset && (
        <div className="flex items-center py-2 pl-4 pr-2 text-white bg-gray-800 rounded shadow-lg pointer-events-auto">
          Liste zurückgesetzt
          <button
            type="button"
            onClick={undoReset}
            className="px-3 py-2 ml-4 font-semibold text-blue-300 rounded hover:text-white"
          >
            Rückgängig
          </button>
        </div>
      )}
    </div>
  );
}
