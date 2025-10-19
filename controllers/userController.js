// // controllers/userController.js
// const { faker } = require('@faker-js/faker');

// // Generate 100 fake users
// const users = Array.from({ length: 100 }, (_, i) => ({
//   id: i + 1,
//   name: faker.person.fullName(),        // ✅ fixed here
//   email: faker.internet.email(),
//   city: faker.location.city()
// }));

// // GET /api/users?page=1&limit=10
// const getUsers = (req, res) => {
//   const page = parseInt(req.query.page) || 1;
//   const limit = parseInt(req.query.limit) || 10;

//   const startIndex = (page - 1) * limit;
//   const endIndex = page * limit;

//   const paginatedUsers = users.slice(startIndex, endIndex);

//   res.json({
//     page,
//     limit,
//     totalUsers: users.length,
//     users: paginatedUsers
//   });
// };

// // GET /api/users/:id
// const getUserById = (req, res) => {
//   const id = parseInt(req.params.id);
//   const user = users.find(u => u.id === id);

//   if (user) {
//     res.json(user);
//   } else {
//     res.status(404).json({ message: 'User not found' });
//   }
// };

// module.exports = {
//   getUsers,
//   getUserById
// };
const { faker } = require('@faker-js/faker');

// Generate 100 fake users
const users = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: faker.person.fullName(),        // ✅ fixed here
  email: faker.internet.email(),
  city: faker.location.city()
}));

// GET /api/users?page=1&limit=10
// chnage api limit valus data 10,20,30
const getUsers = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedUsers = users.slice(startIndex, endIndex);

  res.json({
    page,
    limit,
    totalUsers: users.length,
    users: paginatedUsers
  });
};

// GET /api/users/:id
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

module.exports = {
  getUsers,
  getUserById
};