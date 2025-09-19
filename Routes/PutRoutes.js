const express = require('express');
const router = express.Router(); 
let users = require ('../Data');




// PUT/update a user by email
router.put('/api/users/:email', (req, res) => {
    const userEmail = req.params.email;
    const updatedDetails = req.body;

    const userIndex = users.findIndex(user => user.email === userEmail);

    if (userIndex !== -1) {
        // Update the user's details
        users[userIndex] = { ...users[userIndex], ...updatedDetails };
        res.status(200).json(users[userIndex]);
    } else {
        res.status(404).json({ message: 'User not found.' });
    }
});


module.exports = router;