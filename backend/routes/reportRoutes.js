// Tikhfa - F8 admin report route (admin only)
const express = require('express');
const router = express.Router();
const report = require('../controllers/reportController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, adminOnly, report.getReport);

module.exports = router;
