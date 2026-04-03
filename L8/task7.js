module.exports = function task7(app) {
  let books = [
    { id: 1, title: 'Introduction to Algorithms', author: 'Cormen' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin' },
  ];

  app.get('/books', (req, res) => {
    res.json(books);
  });

  app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const book = books.find((b) => b.id === id);
    if (!book) {
      return res.status(404).send('Book not found');
    }
    res.json(book);
  });

  app.post('/books', (req, res) => {
    const { id, title, author } = req.body || {};
    if (id == null || !title || !author) {
      return res.status(400).send('Invalid request: id, title and author are required');
    }
    const existing = books.find((b) => b.id === id);
    if (existing) {
      return res.status(400).send('Book with this id already exists');
    }
    const newBook = { id, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
  });

  app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { title, author } = req.body || {};
    const book = books.find((b) => b.id === id);
    if (!book) {
      return res.status(404).send('Book not found');
    }
    if (!title && !author) {
      return res.status(400).send('Nothing to update');
    }
    if (title) book.title = title;
    if (author) book.author = author;
    res.json(book);
  });

  app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
      return res.status(404).send('Book not found');
    }
    const removed = books.splice(index, 1)[0];
    res.json({ message: 'Book removed', book: removed });
  });
};

