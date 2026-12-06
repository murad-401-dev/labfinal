// Entry point of the Express API (MVC: routes -> controllers -> models -> data/*.json)
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON request bodies

// Home route so the browser does not show "Cannot GET /"
app.get('/', (req, res) => {
  res.send('Library Book Lending API is running');
});

// Every member's routes are mounted here (each member owns their own route file)
app.use('/api/auth', require('./routes/authRoutes'));       // Murad   - F1, F2
app.use('/api/books', require('./routes/bookRoutes'));      // Tikhfa  - F3, F4
app.use('/api/reports', require('./routes/reportRoutes'));  // Tikhfa  - F8
app.use('/api/loans', require('./routes/loanRoutes'));      // Ayon    - F5, F6, F7

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
