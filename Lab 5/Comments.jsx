import React, { useState } from 'react';

const initialComments = [
  { id: 1, author: 'Sara', text: 'Great explanation of components!', likes: 5, liked: false },
  { id: 2, author: 'Omar', text: 'Props finally make sense to me.', likes: 2, liked: false },
  { id: 3, author: 'Ali', text: 'Can we do a lab on useState next week?', likes: 7, liked: false },
  { id: 4, author: 'You', text: 'Thanks for the lab, this was fun!', likes: 0, liked: false },
];

export default function Comments() {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState('');
  const [nextId, setNextId] = useState(5);

  function postComment(event) {
    event.preventDefault();
    if (text.trim() === '') return;
    const comment = { id: nextId, author: 'You', text: text.trim(), likes: 0, liked: false };
    setComments([comment, ...comments]);
    setNextId(nextId + 1);
    setText('');
  }

  function toggleLike(id) {
    setComments(comments.map((comment) => {
      if (comment.id !== id) return comment;
      const likes = comment.liked ? comment.likes - 1 : comment.likes + 1;
      return { ...comment, likes, liked: !comment.liked };
    }));
  }

  return (
    <section className="panel">
      <h2>Comments ({comments.length})</h2>
      <form onSubmit={postComment}>
        <label htmlFor="comment-text">Your comment</label>
        <div className="input-row">
          <input id="comment-text" value={text} required placeholder="Write a comment…"
            onChange={(event) => setText(event.target.value)} />
          <button type="submit">Post</button>
        </div>
      </form>
      <ul className="comment-list">
        {comments.map((comment) => (
          <li key={comment.id} className="comment">
            <h3>{comment.author}</h3>
            <p>{comment.text}</p>
            <button type="button" className="secondary" aria-pressed={comment.liked}
              aria-label={`${comment.liked ? 'Unlike' : 'Like'} comment by ${comment.author}`}
              onClick={() => toggleLike(comment.id)}>
              <span className="heart" aria-hidden="true">{comment.liked ? '♥' : '♡'}</span> {comment.likes}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
