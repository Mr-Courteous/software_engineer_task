const express = require('express');
const router = express.Router();    
let users = require ('../Data');

// Example route: Get all users
router.get('/api/users', (req, res) => {
    res.status(200).json( users);
});



module.exports = router;