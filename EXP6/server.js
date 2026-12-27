// Experiment 6: Express Server Serving Multiple HTML Pages
// Serve separate HTML files for /, /about, and /contact using the fs module.

import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// Determine the absolute path of the current directory (needed in ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to read and send an HTML file from the public directory
async function sendHtmlFile(fileName, res) {
  const filePath = path.join(__dirname, 'public', fileName);
  try {
    const content = await readFile(filePath, 'utf8');
    res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(content);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).send('Internal Server Error');
  }
}

// Route for Home Page (/)
app.get('/', (req, res) => sendHtmlFile('index.html', res));

// Route for About Page (/about)
app.get('/about', (req, res) => sendHtmlFile('about.html', res));

// Route for Contact Page (/contact)
app.get('/contact', (req, res) => sendHtmlFile('contact.html', res));

// Final handler for unknown routes (404 Not Found)
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
