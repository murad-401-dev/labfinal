// Tikhfa - F3 Book catalogue CRUD + F4 Search, sort, pagination
const Book = require('../models/Book');

const PAGE_SIZE = 5;

// ISBN is valid if it has exactly 10 or 13 digits (dashes/spaces are removed first)
function cleanIsbn(isbn) {
  return String(isbn || '').replace(/[-\s]/g, '');
}
function isValidIsbn(isbn) {
  return /^(\d{10}|\d{13})$/.test(isbn);
}

// GET /api/books?search=&sort=title|year&page=1   (F4)
exports.getBooks = (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  const sort = req.query.sort || 'title';
  const page = Math.max(parseInt(req.query.page) || 1, 1);

  // 1) Search: title OR author, case-insensitive, partial match
  let books = Book.findAll().filter(
    (b) => b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search)
  );

  // 2) Sort by year (number) or by title (A-Z)
  if (sort === 'year') books.sort((a, b) => a.year - b.year);
  else books.sort((a, b) => a.title.localeCompare(b.title));

  // 3) Pagination: 5 books per page
  const total = books.length;
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);
  const start = (page - 1) * PAGE_SIZE;

  res.json({ books: books.slice(start, start + PAGE_SIZE), page, totalPages, total });
};

// GET /api/books/:id
exports.getBook = (req, res) => {
  const book = Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

// POST /api/books  (admin)  body: { title, author, isbn, year, total_copies }   (F3)
exports.createBook = (req, res) => {
  const { title, author, year } = req.body;
  const isbn = cleanIsbn(req.body.isbn);
  const total = Number(req.body.total_copies);

  if (!title || !author) return res.status(400).json({ message: 'Title and author are required' });
  if (!isValidIsbn(isbn)) return res.status(400).json({ message: 'ISBN must be 10 or 13 digits' });
  if (Book.findByIsbn(isbn)) return res.status(400).json({ message: 'ISBN already exists' });
  if (!Number.isInteger(total) || total < 1) return res.status(400).json({ message: 'Total copies must be at least 1' });

  // New book: all copies are available
  const book = Book.create({ title, author, isbn, year: Number(year) || null, total_copies: total, available_copies: total });
  res.status(201).json(book);
};

// PUT /api/books/:id  (admin)   (F3)
exports.updateBook = (req, res) => {
  const book = Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const changes = {};
  if (req.body.title !== undefined) changes.title = req.body.title;
  if (req.body.author !== undefined) changes.author = req.body.author;
  if (req.body.year !== undefined) changes.year = Number(req.body.year);

  // ISBN: valid and unique (another book cannot have it)
  if (req.body.isbn !== undefined) {
    const isbn = cleanIsbn(req.body.isbn);
    if (!isValidIsbn(isbn)) return res.status(400).json({ message: 'ISBN must be 10 or 13 digits' });
    const other = Book.findByIsbn(isbn);
    if (other && other.id !== book.id) return res.status(400).json({ message: 'ISBN already exists' });
    changes.isbn = isbn;
  }

  // total_copies cannot go below the copies currently on loan
  if (req.body.total_copies !== undefined) {
    const total = Number(req.body.total_copies);
    const onLoan = book.total_copies - book.available_copies;
    if (!Number.isInteger(total) || total < onLoan) {
      return res.status(400).json({ message: `Total copies cannot be below ${onLoan} (copies on loan)` });
    }
    changes.total_copies = total;
    changes.available_copies = total - onLoan;
  }

  res.json(Book.update(book.id, changes));
};

// DELETE /api/books/:id  (admin)   (F3)
exports.deleteBook = (req, res) => {
  const book = Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  // Do not delete a book while some copies are still borrowed
  if (book.available_copies < book.total_copies) {
    return res.status(400).json({ message: 'Cannot delete: some copies are on loan' });
  }
  Book.remove(book.id);
  res.json({ message: 'Book deleted' });
};
