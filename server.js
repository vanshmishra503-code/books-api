const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parse JSON request bodies
app.use(express.json());

// Middleware: simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// In-memory "database"
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
];
let nextId = 3;

// Helper: validate title/author
const isValid = (v) => typeof v === 'string' && v.trim().length > 0;

// Home
app.get('/', (req, res) => {
  res.json({ message: 'Books API is running. Use /books' });
});

// GET /books - all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - single book (bonus)
app.get('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.status(200).json(book);
});

// POST /books - add a book
app.post('/books', (req, res) => {
  const { title, author } = req.body || {};
  if (!isValid(title) || !isValid(author)) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  const book = { id: nextId++, title: title.trim(), author: author.trim() };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book
app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const { title, author } = req.body || {};
  if (title !== undefined && !isValid(title)) {
    return res.status(400).json({ error: 'title must be a non-empty string' });
  }
  if (author !== undefined && !isValid(author)) {
    return res.status(400).json({ error: 'author must be a non-empty string' });
  }
  if (title !== undefined) book.title = title.trim();
  if (author !== undefined) book.author = author.trim();
  res.status(200).json(book);
});

// DELETE /books/:id - remove a book
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  const [removed] = books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted', book: removed });
});

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error-handling middleware (also catches invalid JSON bodies)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
