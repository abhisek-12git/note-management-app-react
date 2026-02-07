import React, { useEffect, useState } from 'react'
import '../styles/AddNote.css'

const AddNote = ({ note, setNote, editNote, setEditNote, deleteMsg, setDeleteMsg }) => {
  const [data, setData] = useState({
    title: "",
    description: ""
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (editNote) {
      setData({
        title: editNote.title,
        description: editNote.description
      })
    }
  }, [editNote])

  useEffect(() => {
    if (!error && !success) return
    const timer = setTimeout(() => {
      setError("")
      setSuccess("")
    }, 1500)
    return () => clearTimeout(timer)
  }, [error, success])

  useEffect(() => {
    if (!deleteMsg) return
    const timer = setTimeout(() => {
      setDeleteMsg("")
    }, 1500)
    return () => clearTimeout(timer)
  }, [deleteMsg])

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (data.title === "" || data.description === "") {
      setError("All fields are required!")
      setSuccess("")
      return
    }

    if (editNote) {
      setNote(note.map(item =>
        item.id === editNote.id
          ? { ...item, title: data.title, description: data.description }
          : item
      ))
      setEditNote(null)
      setSuccess("Note updated successfully!")
    } else {
      setNote([...note, {
        id: Date.now(),
        title: data.title,
        description: data.description
      }])
      setSuccess("Note added successfully!")
    }

    setError("")
    setData({ title: "", description: "" })
  }

  return (
    <div className="addnote-container">
      {error && <div className="message-popup error-popup">{error}</div>}
      {success && <div className="message-popup success-popup">{success}</div>}
      {deleteMsg && <div className="message-popup delete-popup">{deleteMsg}</div>}

      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label className="form-label">📝 Title</label>
          <input
            type="text"
            placeholder="Add a title..."
            name="title"
            value={data.title}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">📄 Description</label>
          <textarea
            placeholder="Type your description here..."
            name="description"
            value={data.description}
            onChange={handleChange}
            className="form-textarea"
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          {editNote ? "Update Note" : "Add Note"}
        </button>
      </form>
    </div>
  )
}

export default AddNote