import { useContext, useState } from "react"
import { NewContext } from "./NewContext"
import ConfirmDialog from "./ConfirmDialog"

export default function DeleteTodoIcon({ todo }) {
    const { removeTodoHandler } = useContext(NewContext)
    const [confirming, setConfirming] = useState(false)

    return (
        <div className="flex">
            <button type="button" onClick={() => setConfirming(true)} aria-label={`${todo.name} löschen`} className="flex items-center justify-center rounded w-11 h-11">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-700" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {confirming && (
                <ConfirmDialog
                    message={`"${todo.name}" endgültig löschen?`}
                    confirmLabel="Löschen"
                    onConfirm={() => removeTodoHandler(todo.id)}
                    onClose={() => setConfirming(false)}
                />
            )}
        </div>
    )
}
