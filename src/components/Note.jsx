import React from 'react'
import '../styles/Note.css'

const Note = ({ item }) => {
  return (
    <div className="note-content">
      <h3 className="note-title">{item.title}</h3>
      <p className="note-description">{item.description}</p>
    </div>
  )
}

export default Note