// Book model: { id, title, author, isbn, year, total_copies, available_copies }
const { readData, writeData, nextId } = require('./fileDb');

const FILE = 'books.json';

const Book = {
  findAll: () => readData(FILE),
  findById: (id) => readData(FILE).find((b) => b.id === Number(id)),
  findByIsbn: (isbn) => readData(FILE).find((b) => b.isbn === isbn),
  create: (data) => {
    const books = readData(FILE);
    const book = { id: nextId(books), ...data };
    books.push(book);
    writeData(FILE, books);
    return book;
  },
  update: (id, changes) => {
    const books = readData(FILE);
    const index = books.findIndex((b) => b.id === Number(id));
    if (index === -1) return null;
    books[index] = { ...books[index], ...changes };
    writeData(FILE, books);
    return books[index];
  },
  remove: (id) => {
    const books = readData(FILE);
    const filtered = books.filter((b) => b.id !== Number(id));
    writeData(FILE, filtered);
    return filtered.length !== books.length;
  },
};

module.exports = Book;
