import React, { useState } from 'react';

function MovieCard({ movie, onSave, onRemove }) {
  const [review, setReview] = useState(movie.review);
  const [rating, setRating] = useState(movie.rating);
  const [editing, setEditing] = useState(true);

  function saveReview(event) {
    event.preventDefault();
    onSave(movie.id, review.trim(), rating);
    setEditing(false);
  }

  return (
    <li className="movie-card">
      <h3>{movie.title}</h3>
      {movie.rating > 0 && <div className="posted-review" aria-live="polite">
        <strong>You</strong>
        <p aria-label={`${movie.rating} out of 5 stars`}>{'⭐'.repeat(movie.rating)} ({movie.rating}/5)</p>
        {movie.review && <p className="review-text">{movie.review}</p>}
      </div>}
      {editing ? <form onSubmit={saveReview}>
        <fieldset className="star-rating">
          <legend>Your rating</legend>
          <div className="star-options">
            {[1, 2, 3, 4, 5].map((number) => (
              <button key={number} type="button" aria-label={`Rate ${number} out of 5 stars`}
                aria-pressed={rating === number} className={number <= rating ? 'star selected' : 'star'}
                onClick={() => setRating(number)}>
                <span aria-hidden="true">{number <= rating ? '★' : '☆'}</span>
              </button>
            ))}
          </div>
          <span>{rating ? `Selected: ${rating}/5` : 'Click a star to choose your rating.'}</span>
        </fieldset>
        <label htmlFor={`review-${movie.id}`}>Review</label>
        <textarea id={`review-${movie.id}`} value={review}
          onChange={(event) => setReview(event.target.value)} />
        <div className="actions">
          <button type="submit" disabled={rating === 0}>Post review</button>
          <button type="button" className="secondary" onClick={() => onRemove(movie.id)}>Remove movie</button>
        </div>
      </form> : <div className="actions">
        <button type="button" className="secondary" onClick={() => setEditing(true)}>Edit review</button>
        <button type="button" className="secondary" onClick={() => onRemove(movie.id)}>Remove movie</button>
      </div>}
    </li>
  );
}

export default function MovieWatchlist() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState('');
  const [nextId, setNextId] = useState(1);

  function addMovie(event) {
    event.preventDefault();
    if (title.trim() === '') return;
    const movie = { id: nextId, title: title.trim(), review: '', rating: 0 };
    setMovies([movie, ...movies]);
    setNextId(nextId + 1);
    setTitle('');
  }

  function saveMovie(id, review, rating) {
    setMovies(movies.map((movie) => movie.id === id ? { ...movie, review, rating } : movie));
  }

  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <section className="panel">
      <h2>Movie watchlist</h2>
      <p>Add a movie, then write its review and choose a rating.</p>
      <form onSubmit={addMovie}>
        <label htmlFor="movie-title">Movie title</label>
        <div className="input-row">
          <input id="movie-title" value={title} required placeholder="e.g. Interstellar"
            onChange={(event) => setTitle(event.target.value)} />
          <button type="submit">Add movie</button>
        </div>
      </form>
      <p>{movies.length} movie(s)</p>
      {movies.length === 0 && <p>No movies added yet.</p>}
      <ul className="movie-list">
        {movies.map((movie) => <MovieCard key={movie.id} movie={movie} onSave={saveMovie} onRemove={removeMovie} />)}
      </ul>
    </section>
  );
}
