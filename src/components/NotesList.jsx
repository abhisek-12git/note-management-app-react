import React from 'react'
import Note from './Note'
import '../styles/NoteList.css'

const NotesList = ({ note, setNote, setEditNote, search, setDeleteMsg }) => {

  function handleDelete(id) {
    setNote(note.filter(item => item.id !== id))
    setDeleteMsg("Note deleted successfully")
  }

  const filteredNotes = note.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="notes-grid">
      {filteredNotes.length === 0 && (
        <div className="no-notes-message">
          <div className="no-notes-icon">📝</div>
          No notes found.
        </div>
      )}
      
      {filteredNotes.map((item, index) => (
        <div key={item.id} className="note-card-container">
          <div className="note-number">#{index + 1}</div>
          <Note item={item} />
          
          <div className="actions-container">
            <button 
              className="edit-btn" 
              onClick={() => setEditNote(item)}
            >
               Edit
            </button>
            <button 
              className="delete-btn" 
              onClick={() => handleDelete(item.id)}
            >
               Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default NotesList