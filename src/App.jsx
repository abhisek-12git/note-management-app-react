import React, { useEffect, useState } from 'react'
import SearchNote from './components/SearchNote'
import AddNote from './components/AddNote'
import NotesList from './components/NotesList'
import image from './assets/image.png'
import './styles/App.css'

const App = () => {
  const [note, setNote] = useState(() => {
    const savedNotes = localStorage.getItem("notes")
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  const [editNote, setEditNote] = useState(null)
  const [search, setSearch] = useState("")
  const [deleteMsg, setDeleteMsg] = useState("")

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(note))
  }, [note])

  useEffect(() => {
    if (!deleteMsg) return
    const timer = setTimeout(() => setDeleteMsg(""), 1500)
    return () => clearTimeout(timer)
  }, [deleteMsg])

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>📒 Notes Manager</h1>
          <div className="navbar-subtitle">Your Personal Note-Taking Space</div>
        </div>
        <div className="navbar-search">
          <SearchNote
            search={search}
            setSearch={setSearch}
          />
        </div>
      </nav>

      <div className="main-content">
        <div className="main-section">
          <div className="addnote-left">
            <AddNote
              note={note}
              setNote={setNote}
              editNote={editNote}
              setEditNote={setEditNote}
              deleteMsg={deleteMsg}
              setDeleteMsg={setDeleteMsg}
            />
          </div>
          <div className="image-right">
            <img
              src={image}
              alt="Notes Illustration"
              className="notes-image floating-image"
            />
          </div>
        </div>

        <div className="noteslist-section">
          <h2>Your Notes <span className="notes-count">({note.length})</span></h2>
          <NotesList
            note={note}
            setNote={setNote}
            setEditNote={setEditNote}
            search={search}
            setDeleteMsg={setDeleteMsg}
          />
        </div>
      </div>
    </div>
  )
}

export default App