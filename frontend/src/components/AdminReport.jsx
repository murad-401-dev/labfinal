// Tikhfa - F8 Admin report: top 5 borrowed books + overdue loans
import { useEffect, useState } from 'react';
import { getReport } from '../services/reportApi.js';

export default function AdminReport() {
  const [report, setReport] = useState({ topBooks: [], overdueLoans: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    getReport().then(setReport).catch((err) => setError(err.message));
  }, []);

  return (
    <div className="card">
      <h2>Admin Report</h2>
      {error && <p className="error">{error}</p>}

      <h3>Top 5 most borrowed books</h3>
      <table>
        <thead><tr><th>Title</th><th>Times borrowed</th></tr></thead>
        <tbody>
          {report.topBooks.map((b) => (
            <tr key={b.book_id}><td>{b.title}</td><td>{b.times_borrowed}</td></tr>
          ))}
        </tbody>
      </table>

      <h3>Currently overdue loans</h3>
      {report.overdueLoans.length === 0 ? <p>No overdue loans</p> : (
        <table>
          <thead><tr><th>Member</th><th>Book</th><th>Due date</th><th>Days late</th></tr></thead>
          <tbody>
            {report.overdueLoans.map((l) => (
              <tr key={l.loan_id}>
                <td>{l.member_name}</td><td>{l.book_title}</td><td>{l.due_date}</td>
                <td className="status-Overdue">{l.days_late}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
