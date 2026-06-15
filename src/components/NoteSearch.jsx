import React from "react";

function NoteSearch({ search, onChange }) {
    return (
        <div className="note-search">
            <input
                type="text"
                placeholder="Cari catatan di sini..."
                value={search}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}

export default NoteSearch;