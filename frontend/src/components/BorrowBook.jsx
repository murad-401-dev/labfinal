// Ayon - F5 Borrow a book (enter the Book ID from the catalogue table)
import { useState } from 'react';
import { borrowBook } from '../services/loanApi.js';

export default function BorrowBook({ onChange }) {
  const [bookId, setBookId] = useState('');
  const [message, setMessage] = useState('');
  const [ok, setOk] = useState(false);

  const handleBorrow = async (e) => {
    e.preventDefault();
    try {
      const data = await borrowBook(bookId);
      setOk(true);
      setMessage(`${data.message}. Due date: ${data.loan.due_date}`);
      setBookId('');
      setTimeout(onChange, 1200); // reload lists after showing the message
    } catch (err) {
      setOk(false);
      setMessage(err.message); // e.g. "No copy available" or "3 active loans"
    }
  };

  return (
    <div className="card">
      <h2>Borrow a Book</h2>
      <form onSubmit={handleBorrow}>
        <input type="number" placeholder="Book ID" value={bookId}
          onChange={(e) => setBookId(e.target.value)} required />
        <button type="submit">Borrow</button>
      </form>
      <small>Due date = today + 14 days. Max 3 active loans.</small>
      {message && <p className={ok ? 'success' : 'error'}>{message}</p>}
    </div>
  );
}
