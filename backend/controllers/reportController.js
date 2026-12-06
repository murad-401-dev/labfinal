// Tikhfa - F8 Admin report: top 5 borrowed books + current overdue loans
const Book = require('../models/Book');
const Loan = require('../models/Loan');
const User = require('../models/User');
const { today, daysBetween } = require('../utils/date');

// GET /api/reports  (admin)
exports.getReport = (req, res) => {
  const loans = Loan.findAll();
  const now = today();

  // 1) Count how many times each book was borrowed
  const counts = {};
  loans.forEach((l) => {
    counts[l.book_id] = (counts[l.book_id] || 0) + 1;
  });
  const topBooks = Object.keys(counts)
    .map((bookId) => {
      const book = Book.findById(bookId);
      return { book_id: Number(bookId), title: book ? book.title : 'Deleted book', times_borrowed: counts[bookId] };
    })
    .sort((a, b) => b.times_borrowed - a.times_borrowed)
    .slice(0, 5);

  // 2) Overdue = not returned AND due date is before today
  const overdueLoans = loans
    .filter((l) => !l.returned_at && l.due_date < now)
    .map((l) => {
      const user = User.findById(l.user_id);
      const book = Book.findById(l.book_id);
      return {
        loan_id: l.id,
        member_name: user ? user.name : 'Unknown',
        book_title: book ? book.title : 'Deleted book',
        due_date: l.due_date,
        days_late: daysBetween(l.due_date, now),
      };
    });

  res.json({ topBooks, overdueLoans });
};
