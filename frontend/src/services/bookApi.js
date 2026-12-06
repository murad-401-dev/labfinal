// Tikhfa - F3/F4 book API calls
import { request } from './http.js';

// F4: search, sort, page are sent as query string
export const getBooks = ({ search = '', sort = 'title', page = 1 }) =>
  request(`/api/books?search=${encodeURIComponent(search)}&sort=${sort}&page=${page}`);

// F3: admin only
export const addBook = (book) => request('/api/books', { method: 'POST', body: book });
export const updateBook = (id, book) => request(`/api/books/${id}`, { method: 'PUT', body: book });
export const deleteBook = (id) => request(`/api/books/${id}`, { method: 'DELETE' });
