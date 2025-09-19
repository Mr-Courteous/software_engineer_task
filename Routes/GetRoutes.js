const express = require('express');
const router = express.Router();    
let users = require ('../Data');

// Example route: Get all users
router.get('/api/users', (req, res) => {
    res.status(200).json( users);
});


// Get dashboard details for a specific user
router.get('/api/dashboard/:email', (req, res) => {
    const userEmail = req.params.email;

    // Find the user by email
    const user = users.find(u => u.email === userEmail);

    // If user is not found, return an error
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    // Respond with the dashboard details for the found user
    res.status(200).json(user.dashboardDetails);
});



module.exports = router;