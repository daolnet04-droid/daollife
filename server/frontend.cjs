const express = require('express');
const path = require('path');

const app = express();
const PORT = 3002;

// Serve static files from dist folder
app.use(express.static(path.join(__dirname, '../dist')));

// Handle SPA routing - send all requests to index.html
app.get('*', (req, res, next) => {
  // Skip if it's a file request (has extension)
  if (req.path.includes('.')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 Frontend Server running on http://0.0.0.0:${PORT}`);
});

