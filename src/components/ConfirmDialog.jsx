import { useEffect, useId, useRef } from "react";

// Opens when mounted. The native modal dialog keeps the focus inside, closes on
// Escape and returns the focus afterwards; onClose runs in every case.
export default function ConfirmDialog({ message, confirmLabel, onConfirm, onClose }) {
  const dialogRef = useRef(null);
  const messageId = useId();

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  function confirmHandler() {
    dialogRef.current.close();
    onConfirm();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={messageId}
      className="w-80 max-w-[calc(100%-2rem)] p-6 m-auto bg-white rounded shadow-lg backdrop:bg-black/50"
    >
      <p id={messageId} className="text-lg text-gray-700 break-words">
        {message}
      </p>

      {/* The first button gets the focus, so Enter does not delete by accident. */}
      <div className="flex justify-end mt-6 space-x-2">
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          className="px-4 py-3 transition bg-gray-200 rounded hover:bg-gray-300"
        >
          Abbrechen
        </button>
        <button
          type="button"
          onClick={confirmHandler}
          className="px-4 py-3 text-white transition bg-red-700 rounded hover:bg-red-600"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
