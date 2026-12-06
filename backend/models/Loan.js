// Loan model: { id, user_id, book_id, borrowed_at, due_date, returned_at, fine }
// Dates are stored as "YYYY-MM-DD" strings. returned_at = null while the loan is active.
const { readData, writeData, nextId } = require('./fileDb');

const FILE = 'loans.json';

const Loan = {
  findAll: () => readData(FILE),
  findById: (id) => readData(FILE).find((l) => l.id === Number(id)),
  findByUser: (userId) => readData(FILE).filter((l) => l.user_id === Number(userId)),
  create: (data) => {
    const loans = readData(FILE);
    const loan = { id: nextId(loans), ...data };
    loans.push(loan);
    writeData(FILE, loans);
    return loan;
  },
  update: (id, changes) => {
    const loans = readData(FILE);
    const index = loans.findIndex((l) => l.id === Number(id));
    if (index === -1) return null;
    loans[index] = { ...loans[index], ...changes };
    writeData(FILE, loans);
    return loans[index];
  },
};

module.exports = Loan;
