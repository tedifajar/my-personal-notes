import React from "react";

function NoteActionButton({ variant, onClick }) {
    if (variant === 'delete') {
        return (
            <button
                className="note-item__delete-button"
                type="button"
                // TODO [Basic] panggil onDelete dengan id catatan.
                onClick={onClick}
                data-testid="note-item-delete-button"
            >
                Delete
            </button>
        );
    } else if (variant === 'archive') {
        return (
            <button
                className="note-item__archive-button"
                type="button"
                // TODO [Basic] panggil onArchive dengan id catatan.
                onClick={onClick}
                data-testid="note-item-archive-button"
            >
                Archive
            </button>
        );
    } else if (variant === 'unarchive') {
        return (
            <button
                className="note-item__archive-button"
                type="button"
                // TODO [Basic] panggil onArchive dengan id catatan.
                onClick={onClick}
                data-testid="note-item-archive-button"
            >
                Unarchive
            </button>
        );
    }

    return null
}

export default NoteActionButton;