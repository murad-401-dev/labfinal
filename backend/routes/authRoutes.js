// Murad - F1 auth routes: URL -> controller function
const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', auth.register); // public
router.post('/login', auth.login);       // public
router.post('/logout', auth.logout);     // frontend also removes the token
router.get('/me', protect, auth.me);     // needs token

module.exports = router;
