import React, { useState } from 'react';
import MovieWatchlist from './MovieWatchlist.jsx';
import Comments from './Comments.jsx';

export default function App() {
  const [activePage, setActivePage] = useState('movies');

  return (
    <main className="app">
      <nav className="page-tabs" aria-label="Exercises">
        <button type="button" aria-pressed={activePage === 'movies'} aria-controls="movies-page"
          onClick={() => setActivePage('movies')}>Movie watchlist</button>
        <button type="button" aria-pressed={activePage === 'comments'} aria-controls="comments-page"
          onClick={() => setActivePage('comments')}>Comments</button>
      </nav>
      <div className="exercise-pages">
        <div id="movies-page" hidden={activePage !== 'movies'}>
          <MovieWatchlist />
        </div>
        <div id="comments-page" hidden={activePage !== 'comments'}>
          <Comments />
        </div>
      </div>
      <p className="session-note">Movies, reviews, ratings and likes reset when you refresh.</p>
    </main>
  );
}
