const express = require('express');
const router = express.Router();    
let users = require ('../Data');

// DELETE a user by email
router.delete('/api/users/:email', (req, res) => {
    const userEmail = req.params.email;
    const initialLength = users.length;

    // Filter out the user to be deleted
    users = users.filter(user => user.email !== userEmail);

    if (users.length < initialLength) {
        // User was found and deleted
        res.status(204).send(); // 204 No Content
    } else {
        // User was not found
        res.status(404).json({ message: 'User not found.' });
    }
});


module.exports = router;