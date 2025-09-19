const express = require('express');
const router = express.Router();
let users = require ('../Data');


// Example route: Get all employees
router.post('/api/users', (req, res) => {
    const newUser = req.body;

    // To prevent overwriting, we can add a check for the user's email
    const emailExists = users.some(user => user.email === newUser.email);
    if (emailExists) {
        return res.status(409).json({ message: 'User with this email already exists.' });
    }

    // A simple way to assign an ID based on the current number of users
    // In a real application, you'd use a more robust ID system (e.g., UUID)
    newUser.id = users.length + 1;
    users.push(newUser);

    // Respond with the newly created user and a 201 status code
    res.status(201).json(newUser);
});
module.exports = router;