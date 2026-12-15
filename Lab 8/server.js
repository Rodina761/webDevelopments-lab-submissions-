const express = require('express');

const app = express();
app.use(express.json());

let books = [];
let nextId = 1;

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

app.post('/books', (req, res) => {
  const { title, author, year } = req.body || {};

  if (typeof title !== 'string' || title.trim() === '' ||
      typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({ message: 'Title and author are required' });
  }

  const book = {
    id: nextId,
    title: title.trim(),
    author: author.trim(),
    year: year ?? null,
    available: true,
  };

  books.push(book);
  nextId++;
  res.status(201).json(book);
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books = books.filter((book) => book.id !== id);
  res.json({ message: 'Book deleted' });
});

app.listen(5000, () => {
  console.log('Books server running at http://localhost:5000/books');
});
