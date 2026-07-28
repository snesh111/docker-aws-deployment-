const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Hello, World!',
    host: require('os').hostname(),
    timestamp: new Date().toISOString()
  });
});

// Simple health check endpoint - useful for ALB target group health checks
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});