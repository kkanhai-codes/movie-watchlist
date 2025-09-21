import React from 'react'
import { useWatchlist } from '../watchlist/WatchlistContext.jsx'

const FALLBACK_POSTER = 'https://via.placeholder.com/300x450?text=No+Poster'

export function MovieCard({ movie }) {
  const {
    watchlist, watched,
    addToWatchlist, markWatched,
    removeFromWatchlist, removeFromWatched,
    moveToWatchlist
  } = useWatchlist()

  const inWatchlist = watchlist.some(m => m.id === movie.id)
  const inWatched = watched.some(m => m.id === movie.id)

  return (
    <div className="card">
      <div className="card__poster">
        <img src={movie.poster || FALLBACK_POSTER} alt={`${movie.title} poster`} loading="lazy" />
      </div>
      <div className="card__body">
        <h3 className="card__title">{movie.title}</h3>
        <p className="card__meta">{movie.year || '—'}</p>

        <div className="card__actions">
          {!inWatchlist && !inWatched && (
            <>
              <button className="btn" onClick={() => addToWatchlist(movie)}>Add to Watchlist</button>
              <button className="btn btn--primary" onClick={() => markWatched(movie)}>Mark Watched</button>
            </>
          )}

          {inWatchlist && (
            <>
              <button className="btn btn--primary" onClick={() => markWatched(movie)}>Mark Watched</button>
              <button className="btn btn--ghost" onClick={() => removeFromWatchlist(movie.id)}>Remove</button>
            </>
          )}

          {inWatched && (
            <>
              <button className="btn" onClick={() => moveToWatchlist(movie.id)}>Move to Watchlist</button>
              <button className="btn btn--ghost" onClick={() => removeFromWatched(movie.id)}>Remove</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
