// // routes/userRoutes.js
// const express = require('express');
// const router = express.Router();
// const {
//   getUsers,
//   getUserById
// } = require('../controllers/userController');

// // GET /api/users?page=1&limit=10
// router.get('/', getUsers);

// // GET /api/users/:id
// router.get('/:id', getUserById);

// module.exports = router;

const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById
} = require('../controllers/userController');

// GET /api/users?page=1&limit=10
router.get('/', getUsers);

// GET /api/users/:id
router.get('/:id', getUserById);

module.exports = router;
