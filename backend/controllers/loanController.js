// Ayon - F5 Borrow, F6 Return + fine, F7 My Loans
const Loan = require('../models/Loan');
const Book = require('../models/Book');
const { today, addDays, daysBetween } = require('../utils/date');

const MAX_ACTIVE_LOANS = 3;
const LOAN_DAYS = 14;
const FINE_PER_DAY = 5; // BDT

// POST /api/loans   body: { book_id }   (F5)
exports.borrowBook = (req, res) => {
  const book = Book.findById(req.body.book_id);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  // Rule 1: a copy must be available
  if (book.available_copies < 1) {
    return res.status(400).json({ message: 'No copy available' });
  }

  // Rule 2: max 3 active (not returned) loans per member
  const active = Loan.findByUser(req.user.id).filter((l) => !l.returned_at);
  if (active.length >= MAX_ACTIVE_LOANS) {
    return res.status(400).json({ message: 'You already have 3 active loans' });
  }

  // Create the loan: due date = today + 14 days
  const borrowedAt = today();
  const loan = Loan.create({
    user_id: req.user.id,
    book_id: book.id,
    borrowed_at: borrowedAt,
    due_date: addDays(borrowedAt, LOAN_DAYS),
    returned_at: null,
    fine: 0,
  });

  // One less copy on the shelf
  Book.update(book.id, { available_copies: book.available_copies - 1 });

  res.status(201).json({ message: 'Book borrowed', loan });
};

// PUT /api/loans/:id/return   (F6)
exports.returnBook = (req, res) => {
  const loan = Loan.findById(req.params.id);
  if (!loan) return res.status(404).json({ message: 'Loan not found' });

  // A member can return only their own loan (admin can return any)
  if (loan.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not your loan' });
  }

  // A loan cannot be returned twice
  if (loan.returned_at) {
    return res.status(400).json({ message: 'This loan is already returned' });
  }

  // Fine = 5 BDT for each day after the due date
  const returnedAt = today();
  const daysLate = Math.max(daysBetween(loan.due_date, returnedAt), 0);
  const fine = daysLate * FINE_PER_DAY;

  const updated = Loan.update(loan.id, { returned_at: returnedAt, fine });

  // The copy is back on the shelf
  const book = Book.findById(loan.book_id);
  if (book) Book.update(book.id, { available_copies: book.available_copies + 1 });

  res.json({ message: fine ? `Returned late. Fine: ${fine} BDT` : 'Returned on time', loan: updated, days_late: daysLate });
};

// GET /api/loans/my   (F7) - status is computed on the server from today's date
exports.myLoans = (req, res) => {
  const now = today();
  const loans = Loan.findByUser(req.user.id).map((l) => {
    const book = Book.findById(l.book_id);
    let status = 'Active';
    if (l.returned_at) status = 'Returned';
    else if (l.due_date < now) status = 'Overdue';

    return { ...l, book_title: book ? book.title : 'Deleted book', status };
  });
  res.json(loans);
};
