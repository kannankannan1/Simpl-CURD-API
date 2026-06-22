const express = require('express');
const app = express();

app.use(express.json());

// Sample users array
let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Alice" }
];


// 1. GET /users - Fetch all users
app.get('/users', (req, res) => {
    res.json(users);
});


// 2. POST /users - Add a new user
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);
    res.status(201).json(newUser);
});


// 3. PUT /users/:id - Update user
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name;
    res.json(user);
});


// 4. DELETE /users/:id - Delete user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    users = users.filter(u => u.id !== id);

    res.json({ message: "User deleted successfully" });
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});