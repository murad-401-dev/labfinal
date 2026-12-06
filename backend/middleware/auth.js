// AUTH MIDDLEWARE (final version, by Murad - F1/F2)
// The stub login (x-user-id header) was replaced here, in this ONE file, by JWT.
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'library_secret_key';

// protect(): user must send "Authorization: Bearer <token>"
function protect(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null;
  if (!token) return res.status(401).json({ message: 'Not logged in' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET); // { id, role }
    const user = User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: 'User not found' });
    req.user = User.safe(user); // available in every controller
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// adminOnly(): use after protect(). Members get 403 Forbidden.
function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin only' });
  }
  next();
}

module.exports = { protect, adminOnly, JWT_SECRET };
