import React from 'react'
import '../styles/SearchNote.css'

const SearchNote = ({ search, setSearch }) => {
  return (
    <div className="search-container">
      <input
        type="search"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
    </div>
  )
}

export default SearchNote