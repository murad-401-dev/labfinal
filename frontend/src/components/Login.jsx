// Murad - F1 Register / Login / Logout (replaces the stub "switch user" dropdown)
import { useEffect, useState } from 'react';
import { registerUser, loginUser, logoutUser, getMe } from '../services/authApi.js';

export default function Login({ onUserChange }) {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  // Save the logged-in user here and tell App.jsx
  const setCurrent = (u) => {
    setUser(u);
    onUserChange(u);
  };

  // On page load: if a token is saved, ask the server who we are
  useEffect(() => {
    localStorage.removeItem('x-user-id'); // stub header is not used any more
    if (localStorage.getItem('token')) {
      getMe().then(setCurrent).catch(() => localStorage.removeItem('token'));
    }
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (mode === 'register' && form.password.length < 8) {
      return setMessage('Password must be at least 8 characters');
    }
    try {
      const data = mode === 'login' ? await loginUser(form) : await registerUser(form);
      localStorage.setItem('token', data.token); // keep the JWT
      setCurrent(data.user);
      setForm({ name: '', email: '', password: '' });
    } catch (err) {
      setMessage(err.message);
    }
  };

  // Logout = remove the token, session ends
  const handleLogout = async () => {
    await logoutUser().catch(() => {});
    localStorage.removeItem('token');
    setCurrent(null);
  };

  if (user) {
    return (
      <div className="card">
        Logged in as <b>{user.name}</b> ({user.email}) - role: <b>{user.role}</b>{' '}
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>{mode === 'login' ? 'Login' : 'Register'}</h3>
      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password (min 8)" value={form.password} onChange={handleChange} required />
        <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
      </form>
      <p>
        {mode === 'login' ? 'No account? ' : 'Have an account? '}
        <a href="#" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Register' : 'Login'}
        </a>
      </p>
      <small>Demo: admin@lib.com / admin1234, member1@lib.com / member1234</small>
      {message && <p className="error">{message}</p>}
    </div>
  );
}
