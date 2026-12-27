// Experiment 3: Creating a Basic HTTP Server Using Node.js
// Create an HTTP server using http.createServer(), respond with "Hello World",
// and return status code 200 along with Content-Type and X-Workshop headers.

const http = require('http');

const PORT = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Set HTTP status code to 200 (OK)
  res.statusCode = 200;

  // Set response headers
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('X-Workshop', 'FSD-Workshop-I');

  // Send the response body and close the response
  res.end('Hello World');
});

// Start listening for incoming requests
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
