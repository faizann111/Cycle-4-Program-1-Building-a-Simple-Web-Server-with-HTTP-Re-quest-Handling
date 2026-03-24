const express = require('express');
const route = express.Router(); // Create a router instance

// Handle GET request
route.get('/', (req, res) => {
    res.status(200).send('Hello, World! In GET');
});

// Handle POST request
route.post('/', (req, res) => {
    const payload = req.body; // Access request body
    res.status(201).send({
        message: 'Hello, World! In POST',
        receivedData: payload
    });
});

module.exports = route; // Export router
