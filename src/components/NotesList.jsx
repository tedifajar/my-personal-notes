import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword }) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes?.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Notes masih kosong. Silahkan tambahkan catatan 😄
        </p>
      </div>
    );
  }

  // Fungsi pembantu untuk mengubah key menjadi judul header yang estetik
  const formatGroupHeader = (groupKey) => {
    // Memisahkan kembali string "tahun-bulan" (ex: "2026-06") untuk diformat ke teks lokal
    const [year, month] = groupKey.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleString('id-ID', { month: 'long', year: 'numeric' });
  };

  // LOGIKA ADVANCED: Mengelompokkan catatan per bulan-tahun
  const groupedNotes = {};
  
  notes.forEach((note) => {
    const dateObj = new Date(note.createdAt);
    const year = dateObj.getFullYear();
    // Menambahkan angka 0 di depan jika bulan < 10 (ex: "06") agar sorting key tetap konsisten
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    
    // Hasilnya berbentuk string pengenal unik: "2026-06"
    const groupKey = `${year}-${month}`;

    if (!groupedNotes[groupKey]) {
      groupedNotes[groupKey] = [];
    }

    groupedNotes[groupKey].push(note);
  });

  return (
    // Mengubah class pembungkus luar agar grid list tidak bertabrakan dengan grid milik grup internal
    <div className="notes-list-container" data-testid={dataTestId}>
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}
      {Object.entries(groupedNotes).map(([groupKey, groupItems]) => (
        <section 
          key={groupKey} 
          data-testid={`${groupKey}-group`} 
          className="notes-group"
        >
          <h3 className="notes-group__label">{formatGroupHeader(groupKey)}</h3>
          <span 
            data-testid={`${groupKey}-group-count`}
            className="notes-group__count"
          >
            {groupItems.length} catatan
          </span>

          {/* Di dalam grup ini, baru kita render isi NoteItem miliknya */}
          <div className="notes-list">
            {groupItems.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;