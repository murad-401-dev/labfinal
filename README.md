# Library Book Lending System (Team 1)

Members borrow and return books; the admin manages the catalogue.

- **frontend/**: React (Vite), port 5173, proxies `/api` to the backend
- **backend/**: Node.js + Express (MVC), port 5000, JSON file storage in `backend/data/`

## Run

```bash
cd backend
npm install
npm run seed      # sample data: 1 admin, 3 members, 12 books, 3 loans
npm start         # http://localhost:5000

cd frontend
npm install
npm run dev       # http://localhost:5173
```

Demo logins: `admin@lib.com / admin1234`, `member1@lib.com / member1234` (also member2, member3).

## Team and features

| Member | Features | Backend | Frontend |
|---|---|---|---|
| Murad | F1 Register/Login/Logout (JWT), F2 Roles (admin/member, 403) | authController, authRoutes, middleware/auth.js | Login.jsx, authApi.js |
| Tikhfa | F3 Book CRUD, F4 Search/Sort/Pagination, F8 Admin report | bookController, bookRoutes, reportController, reportRoutes | BookList.jsx, BookForm.jsx, AdminReport.jsx, bookApi.js, reportApi.js |
| Ayon | F5 Borrow, F6 Return + fine, F7 My Loans | loanController, loanRoutes | BorrowBook.jsx, MyLoans.jsx, loanApi.js |

## API

| Method | URL | Who | Feature |
|---|---|---|---|
| POST | /api/auth/register | public | F1 |
| POST | /api/auth/login | public | F1 |
| POST | /api/auth/logout | any | F1 |
| GET | /api/auth/me | logged in | F1 |
| GET | /api/books?search=&sort=title\|year&page=1 | logged in | F4 |
| GET | /api/books/:id | logged in | F3 |
| POST | /api/books | admin | F3 |
| PUT | /api/books/:id | admin | F3 |
| DELETE | /api/books/:id | admin | F3 |
| POST | /api/loans | logged in | F5 |
| PUT | /api/loans/:id/return | owner/admin | F6 |
| GET | /api/loans/my | logged in | F7 |
| GET | /api/reports | admin | F8 |
