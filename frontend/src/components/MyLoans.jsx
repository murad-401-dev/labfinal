// Ayon - F7 My Loans page + F6 Return button (fine shown after return)
import { useEffect, useState } from 'react';
import { getMyLoans, returnLoan } from '../services/loanApi.js';

export default function MyLoans({ onChange }) {
  const [loans, setLoans] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getMyLoans().then(setLoans).catch((err) => setMessage(err.message));
  }, []);

  const handleReturn = async (id) => {
    try {
      const data = await returnLoan(id);
      alert(data.message); // e.g. "Returned late. Fine: 30 BDT"
      onChange();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <h2>My Loans</h2>
      {loans.length === 0 ? <p>No loans yet</p> : (
        <table>
          <thead>
            <tr><th>Book</th><th>Borrowed</th><th>Due</th><th>Status</th><th>Fine</th><th></th></tr>
          </thead>
          <tbody>
            {loans.map((l) => (
              <tr key={l.id}>
                <td>{l.book_title}</td><td>{l.borrowed_at}</td><td>{l.due_date}</td>
                <td className={'status-' + l.status}>{l.status}</td>
                <td>{l.fine} BDT</td>
                <td>{!l.returned_at && <button onClick={() => handleReturn(l.id)}>Return</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {message && <p className="error">{message}</p>}
    </div>
  );
}
