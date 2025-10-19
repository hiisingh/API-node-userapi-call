// // index.js
// const express = require('express');
// const dotenv = require('dotenv');
// const userRoutes = require('./routes/userRoutes');

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(express.json());

// // Base route
// app.get('/', (req, res) => {
//   res.send('API is running...');
// });

// // Users route
// app.use('/api/users', userRoutes);

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


const express = require('express');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Base route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Users route
app.use('/api/users', userRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});