// STUB LOGIN (shared skeleton). Murad will replace this ONE file with real JWT.
// The current user comes from header "x-user-id" (default = admin, id 1).
const User = require('../models/User');

// protect(): find the user from the header and put it on req.user
function protect(req, res, next) {
  const id = req.headers['x-user-id'] || 1;
  const user = User.findById(id);
  if (!user) return res.status(401).json({ message: 'User not found' });
  req.user = User.safe(user);
  next();
}

// adminOnly(): use after protect(). Members get 403 Forbidden.
function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin only' });
  }
  next();
}

module.exports = { protect, adminOnly };
