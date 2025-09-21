import React, { useEffect, useState } from 'react'

export function SearchBar({ query, onChange, placeholder = 'Search movies...' }) {
  const [local, setLocal] = useState(query || '')

  // Debounce input -> parent
  useEffect(() => {
    const t = setTimeout(() => onChange(local), 250)
    return () => clearTimeout(t)
  }, [local, onChange])

  useEffect(() => setLocal(query || ''), [query])

  return (
    <div className="searchbar">
      <input
        className="input"
        type="text"
        value={local}
        placeholder={placeholder}
        onChange={(e) => setLocal(e.target.value)}
        aria-label="Search movies"
      />
      {local && (
        <button className="btn btn--ghost" onClick={() => setLocal('')} aria-label="Clear">
          ✕
        </button>
      )}
    </div>
  )
}
