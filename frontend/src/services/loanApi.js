// Ayon - F5/F6/F7 loan API calls
import { request } from './http.js';

export const borrowBook = (bookId) => request('/api/loans', { method: 'POST', body: { book_id: Number(bookId) } });
export const returnLoan = (loanId) => request(`/api/loans/${loanId}/return`, { method: 'PUT' });
export const getMyLoans = () => request('/api/loans/my');
