// Tikhfa - F3 Add / Edit book form (admin)
import { useState } from 'react';
import { addBook, updateBook } from '../services/bookApi.js';

const empty = { title: '', author: '', isbn: '', year: '', total_copies: 1 };

// editBook = book being edited, or null when adding a new one
export default function BookForm({ editBook, onDone }) {
  const [form, setForm] = useState(editBook || empty);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // Quick check on the client; the server checks again
    const isbn = form.isbn.replace(/[-\s]/g, '');
    if (!/^(\d{10}|\d{13})$/.test(isbn)) return setError('ISBN must be 10 or 13 digits');

    const data = { ...form, year: Number(form.year), total_copies: Number(form.total_copies) };
    try {
      if (editBook) await updateBook(editBook.id, data);
      else await addBook(data);
      setForm(empty);
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <b>{editBook ? `Edit book #${editBook.id}` : 'Add a new book'}</b>
      <br />
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
      <input name="isbn" placeholder="ISBN (10/13 digits)" value={form.isbn} onChange={handleChange} required />
      <input name="year" type="number" placeholder="Year" value={form.year} onChange={handleChange} />
      <input name="total_copies" type="number" min="0" placeholder="Total copies" value={form.total_copies} onChange={handleChange} />
      <button type="submit">{editBook ? 'Update' : 'Add'}</button>
      {editBook && <button type="button" onClick={onDone}>Cancel</button>}
      {error && <p className="error">{error}</p>}
    </form>
  );
}
