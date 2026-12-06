// Shared fetch helper used by every member's service file.
// It adds the login info to every request:
//  - "Authorization: Bearer <token>" after real JWT login (Murad F1)
//  - "x-user-id" while the stub login is used
export async function request(url, options = {}) {
  const headers = { 'Content-Type': 'application/json' };

  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  const userId = localStorage.getItem('x-user-id');
  if (userId) headers['x-user-id'] = userId;

  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
