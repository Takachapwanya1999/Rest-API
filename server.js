const express = require('express');
const app = express();

app.use(express.json());

let users = [];
let nextId = 1;

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the User API.🎓 Use /users for CRUD operations.' });
});

// GET /users - Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET /users/:id - Get a single user by ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// POST /users - Create a new user
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email || !age) {
    return res.status(400).json({ message: 'Missing required fields: name, email, age' });
  }
  const user = { id: nextId++, name, email, age: parseInt(age) };
  users.push(user);
  res.status(201).json(user);
});

// PUT /users/:id - Update a user by ID
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { name, email, age } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (age) user.age = parseInt(age);
  res.json(user);
});

// DELETE /users/:id - Delete a user by ID
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ message: 'User not found' });
  users.splice(index, 1);
  res.json({ message: 'User deleted successfully' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});