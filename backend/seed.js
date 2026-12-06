// Seed script: run "npm run seed" to reset data/*.json with sample data
const bcrypt = require('bcryptjs');
const { writeData } = require('./models/fileDb');
const { today, addDays } = require('./utils/date');

// 1 admin + 3 members (passwords are hashed with bcryptjs)
const users = [
  { id: 1, name: 'Admin', email: 'admin@lib.com', password: bcrypt.hashSync('admin1234', 10), role: 'admin' },
  { id: 2, name: 'Member One', email: 'member1@lib.com', password: bcrypt.hashSync('member1234', 10), role: 'member' },
  { id: 3, name: 'Member Two', email: 'member2@lib.com', password: bcrypt.hashSync('member1234', 10), role: 'member' },
  { id: 4, name: 'Member Three', email: 'member3@lib.com', password: bcrypt.hashSync('member1234', 10), role: 'member' },
];

// 12 books with valid 10 or 13 digit ISBNs
const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', year: 2008, total_copies: 3, available_copies: 3 },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '9780201616224', year: 1999, total_copies: 2, available_copies: 2 },
  { id: 3, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '9780262033848', year: 2009, total_copies: 4, available_copies: 4 },
  { id: 4, title: 'Design Patterns', author: 'Erich Gamma', isbn: '0201633612', year: 1994, total_copies: 2, available_copies: 2 },
  { id: 5, title: 'Refactoring', author: 'Martin Fowler', isbn: '9780134757599', year: 2018, total_copies: 2, available_copies: 2 },
  { id: 6, title: "You Don't Know JS", author: 'Kyle Simpson', isbn: '9781491904244', year: 2014, total_copies: 3, available_copies: 3 },
  { id: 7, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', isbn: '9781593279509', year: 2019, total_copies: 2, available_copies: 2 },
  { id: 8, title: 'The C Programming Language', author: 'Brian Kernighan', isbn: '0131103628', year: 1988, total_copies: 1, available_copies: 1 },
  { id: 9, title: 'Head First Java', author: 'Kathy Sierra', isbn: '9780596009205', year: 2005, total_copies: 2, available_copies: 2 },
  { id: 10, title: 'Code Complete', author: 'Steve McConnell', isbn: '0735619670', year: 2004, total_copies: 1, available_copies: 1 },
  { id: 11, title: 'Deep Work', author: 'Cal Newport', isbn: '9781455586691', year: 2016, total_copies: 2, available_copies: 2 },
  { id: 12, title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', year: 2020, total_copies: 3, available_copies: 3 },
];

// 3 loans: one overdue, one active, one already returned
const t = today();
const loans = [
  // Overdue: borrowed 20 days ago, due 6 days ago, not returned
  { id: 1, user_id: 2, book_id: 1, borrowed_at: addDays(t, -20), due_date: addDays(t, -6), returned_at: null, fine: 0 },
  // Active: borrowed 3 days ago
  { id: 2, user_id: 3, book_id: 3, borrowed_at: addDays(t, -3), due_date: addDays(t, 11), returned_at: null, fine: 0 },
  // Returned on time
  { id: 3, user_id: 2, book_id: 5, borrowed_at: addDays(t, -30), due_date: addDays(t, -16), returned_at: addDays(t, -18), fine: 0 },
];

// Active loans take one copy each
books[0].available_copies -= 1; // book 1 (loan 1)
books[2].available_copies -= 1; // book 3 (loan 2)

writeData('users.json', users);
writeData('books.json', books);
writeData('loans.json', loans);
console.log('Seed done: 4 users, 12 books, 3 loans');
