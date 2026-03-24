const express = require('express'); // Import Express framework
const app = express();              // Create an Express app

// Middleware to parse JSON request bodies
app.use(express.json());

const router = require('./router'); // Import router module

// Use router for all requests starting with '/api'
app.use('/api', router);

// Start the server on port 3000
app.listen(3000, () => {
    console.log('Server started on port 3000');
});
