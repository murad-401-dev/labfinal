// Tikhfa - F4 Search / sort / pagination + F3 edit & delete buttons (admin)
import { useEffect, useState } from 'react';
import { getBooks, deleteBook } from '../services/bookApi.js';
import BookForm from './BookForm.jsx';

export default function BookList({ user, onChange }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('title');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editing, setEditing] = useState(null); // book being edited
  const [error, setError] = useState('');

  const isAdmin = user.role === 'admin';

  // Load books whenever search, sort or page changes
  const load = () => {
    getBooks({ search, sort, page })
      .then((data) => {
        setBooks(data.books);
        setTotalPages(data.totalPages);
      })
      .catch((err) => setError(err.message));
  };
  useEffect(load, [search, sort, page]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return;
    try {
      await deleteBook(id);
      onChange(); // reload everything
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Book Catalogue</h2>

      {/* Search resets to page 1 */}
      <input placeholder="Search title or author" value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="title">Sort by title</option>
        <option value="year">Sort by year</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Author</th><th>ISBN</th><th>Year</th><th>Available</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.isbn}</td><td>{b.year}</td>
              <td>{b.available_copies} / {b.total_copies}</td>
              {isAdmin && (
                <td>
                  <button onClick={() => setEditing(b)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination: 5 per page */}
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
      <span> Page {page} of {totalPages} </span>
      <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>

      {error && <p className="error">{error}</p>}

      {/* Admin only: add / edit form */}
      {isAdmin && (
        <div style={{ marginTop: 12 }}>
          <BookForm key={editing ? editing.id : 'new'} editBook={editing}
            onDone={() => { setEditing(null); onChange(); }} />
        </div>
      )}
    </div>
  );
}
