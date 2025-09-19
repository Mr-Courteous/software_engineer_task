// Core Express and database connection
const express = require('express');
const cors = require('cors');

// Routes
const PostRoutes = require('./Routes/PostRoutes'); 
const PutRoutes = require('./Routes/PutRoutes');
const DeleteRoutes = require('./Routes/DeleteRoutes');
const GetRoutes = require('./Routes/GetRoutes');

  


// Initialize Express app
const app = express();

// --- Global Middleware ---

app.use(cors()); // Allow requests from all origins
app.use(express.json());


// --- API Routes ---
app.use( PostRoutes);
app.use( PutRoutes);
app.use( DeleteRoutes);
app.use( GetRoutes);



// --- Root Route ---
app.get('/', (req, res) => {
    res.send('Hello from your Express server!');
});

// --- Example Query Route ---
app.get('/api/greet', (req, res) => {
    const name = req.query.name || 'Guest';
    res.status(200).json({ message: `Greetings, ${name}!` });
});

// --- Start Server ---
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});