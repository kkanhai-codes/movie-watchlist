import React from 'react'
import { MovieCard } from './MovieCard.jsx'

export function MovieGrid({ movies }) {
  if (!movies?.length) {
    return <p className="empty">No movies found.</p>
  }
  return (
    <div className="grid">
      {movies.map(m => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  )
}
