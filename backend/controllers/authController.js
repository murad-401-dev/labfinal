// Murad - F1 Registration and login (controller = the logic)
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET } = require('../middleware/auth');

// Create a JWT that stores the user id and role (valid for 1 day)
function makeToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
}

// POST /api/auth/register  body: { name, email, password }
exports.register = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  }
  if (User.findByEmail(email)) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  // Hash the password, never store plain text. New users are always "member".
  const hashed = bcrypt.hashSync(password, 10);
  const user = User.create({ name, email: email.toLowerCase(), password: hashed, role: 'member' });

  res.status(201).json({ message: 'Registered successfully', token: makeToken(user), user: User.safe(user) });
};

// POST /api/auth/login  body: { email, password }
exports.login = (req, res) => {
  const { email, password } = req.body;
  const user = User.findByEmail(email || '');

  // Same message for wrong email or wrong password (safer)
  if (!user || !bcrypt.compareSync(password || '', user.password)) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({ message: 'Login successful', token: makeToken(user), user: User.safe(user) });
};

// POST /api/auth/logout - JWT is stateless, so the frontend deletes the token
exports.logout = (req, res) => {
  res.json({ message: 'Logged out. Token removed on client.' });
};

// GET /api/auth/me - who am I? (needs a valid token)
exports.me = (req, res) => {
  res.json(req.user);
};
