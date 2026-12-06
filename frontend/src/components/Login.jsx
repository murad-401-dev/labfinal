// STUB LOGIN (shared skeleton): "switch user" dropdown that stores x-user-id.
// Murad replaces this file with the real Register / Login / Logout form.
import { useEffect, useState } from 'react';

// Hard-coded users from seed.js
const USERS = [
  { id: 1, name: 'Admin', role: 'admin' },
  { id: 2, name: 'Member One', role: 'member' },
  { id: 3, name: 'Member Two', role: 'member' },
  { id: 4, name: 'Member Three', role: 'member' },
];

export default function Login({ onUserChange }) {
  const [userId, setUserId] = useState(localStorage.getItem('x-user-id') || '1');

  // Save the chosen id; services/http.js sends it as "x-user-id" header
  useEffect(() => {
    localStorage.setItem('x-user-id', userId);
    onUserChange(USERS.find((u) => String(u.id) === String(userId)));
  }, [userId]);

  return (
    <div className="card">
      Switch user (stub login):{' '}
      <select value={userId} onChange={(e) => setUserId(e.target.value)}>
        {USERS.map((u) => (
          <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
        ))}
      </select>
    </div>
  );
}
