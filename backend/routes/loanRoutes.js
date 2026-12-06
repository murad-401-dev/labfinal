// Ayon - F5/F6/F7 loan routes (all need a logged-in user)
const express = require('express');
const router = express.Router();
const loans = require('../controllers/loanController');
const { protect } = require('../middleware/auth');

router.get('/my', protect, loans.myLoans);              // F7 My Loans
router.post('/', protect, loans.borrowBook);            // F5 Borrow
router.put('/:id/return', protect, loans.returnBook);   // F6 Return + fine

module.exports = router;
