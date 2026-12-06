// Murad - F1 auth API calls
import { request } from './http.js';

export const registerUser = (data) => request('/api/auth/register', { method: 'POST', body: data });
export const loginUser = (data) => request('/api/auth/login', { method: 'POST', body: data });
export const logoutUser = () => request('/api/auth/logout', { method: 'POST' });
export const getMe = () => request('/api/auth/me');
