import React from "react";

function NoteSearch({ search, onChange, dataTestId = 'note-search' }) {
    return (
        <div className="note-search" data-testid={dataTestId}>
            <input
                type="text"
                placeholder="Cari catatan di sini..."
                value={search}
                data-testid={`${dataTestId}-input`}
                onChange={(event) => onChange(event.target.value)}
            />
        </div>
    );
}

export default NoteSearch;