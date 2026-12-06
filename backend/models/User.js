// User model: { id, name, email, password (hashed), role: 'admin' | 'member' }
const { readData, writeData, nextId } = require('./fileDb');

const FILE = 'users.json';

const User = {
  findAll: () => readData(FILE),
  findById: (id) => readData(FILE).find((u) => u.id === Number(id)),
  findByEmail: (email) =>
    readData(FILE).find((u) => u.email.toLowerCase() === String(email).toLowerCase()),
  create: (data) => {
    const users = readData(FILE);
    const user = { id: nextId(users), ...data };
    users.push(user);
    writeData(FILE, users);
    return user;
  },
  // Remove the password before sending a user to the client
  safe: (user) => {
    if (!user) return null;
    const { password, ...rest } = user;
    return rest;
  },
};

module.exports = User;
