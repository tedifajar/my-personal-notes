import React from 'react';
import { showFormattedDate } from '../utils';
import NoteActionButton from './NoteActionButton';

function NoteItem({ note, onDelete, onArchive, searchKeyword }) {
  const titleText = note?.title || '';
  const bodyText = note?.body || '';
  const keyword = searchKeyword || '';
  let renderedTitle = titleText;
  let renderedBody = bodyText;

  if (keyword) {
    // Jika ada keyword, gunting string menggunakan Regular Expression (RegExp)
    // 'gi' artinya: global (semua kata) dan ignore case (tidak peduli huruf besar/kecil)
    const regex = new RegExp(`(${keyword})`, 'gi');
    const parts = titleText.split(regex);
    const bodyParts = bodyText.split(regex);
    // Di titik ini, jika judul "Belajar React" dan keyword "react",
    // variabel 'parts' akan berisi array: ["Belajar ", "React", ""]

    renderedTitle = parts.map((part, index) => {
      const isMatch = part.toLowerCase() === keyword.toLowerCase();

      return isMatch ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      );
    });

    renderedBody = bodyParts.map((part, index) => {
      const isMatch = part.toLowerCase() === keyword.toLowerCase();

      return isMatch ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      );
    });
  }


  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* TODO [Basic] tampilkan judul catatan menggunakan note.title */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {renderedTitle}
        </h3>
        {/* TODO [Basic] gunakan util showFormattedDate untuk menampilkan tanggal dibuat. */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note?.createdAt)}
        </p>
        {/* TODO [Basic] tampilkan isi catatan dari note.body */}
        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <p className="note-item__body" data-testid="note-item-body">
          {renderedBody}
        </p>
      </div>
      <div className="note-item__action" data-testid="note-item-action">
        {/* TODO [Skilled] pecah tombol aksi menjadi komponen terpisah bernama `NoteActionButton` dengan menerima props `variant` dan `onClick` */}
        <NoteActionButton
          variant='delete'
          // TODO [Basic] panggil onDelete dengan id catatan.
          onClick={() => onDelete(note?.id)}
        />

        {/* TODO [Advanced] implementasikan tombol arsip untuk fitur mengarsipkan catatan */}
        <NoteActionButton
          variant={note?.archived ? 'unarchive' : 'archive'}
          onClick={() => onArchive(note?.id)}
        />
      </div>
    </div>
  );
}

export default NoteItem;