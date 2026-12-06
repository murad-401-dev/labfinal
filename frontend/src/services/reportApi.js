// Tikhfa - F8 admin report API call
import { request } from './http.js';

export const getReport = () => request('/api/reports');
