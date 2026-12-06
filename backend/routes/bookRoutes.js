// Tikhfa - F3/F4 book routes
const express = require('express');
const router = express.Router();
const books = require('../controllers/bookController');
const { protect, adminOnly } = require('../middleware/auth');

// Any logged-in user can view/search books (F4)
router.get('/', protect, books.getBooks);
router.get('/:id', protect, books.getBook);

// Only admin can add / edit / delete (F3). A member gets 403 from adminOnly.
router.post('/', protect, adminOnly, books.createBook);
router.put('/:id', protect, adminOnly, books.updateBook);
router.delete('/:id', protect, adminOnly, books.deleteBook);

module.exports = router;
