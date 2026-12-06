import { useState } from 'react';
// Every member's component is imported here (each member owns their own file)
import Login from './components/Login.jsx';             // Murad  - F1, F2
import BookList from './components/BookList.jsx';       // Tikhfa - F3, F4
import AdminReport from './components/AdminReport.jsx'; // Tikhfa - F8
import BorrowBook from './components/BorrowBook.jsx';   // Ayon   - F5
import MyLoans from './components/MyLoans.jsx';         // Ayon   - F6, F7

export default function App() {
  const [user, setUser] = useState(null);   // logged-in user { id, name, role }
  const [version, setVersion] = useState(0); // bump to reload all lists

  const refresh = () => setVersion((v) => v + 1);
  const key = `${user?.id}-${version}`; // new key = component reloads its data

  return (
    <div className="container">
      <h1>📚 Library Book Lending System</h1>
      <Login onUserChange={setUser} />

      {user && (
        <>
          <BookList key={'books' + key} user={user} onChange={refresh} />
          <div className="row">
            <BorrowBook key={'borrow' + key} onChange={refresh} />
            <MyLoans key={'loans' + key} onChange={refresh} />
          </div>
          {user.role === 'admin' && <AdminReport key={'report' + key} />}
        </>
      )}
    </div>
  );
}
