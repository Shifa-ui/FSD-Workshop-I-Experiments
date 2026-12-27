// Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js
// Built-in HTTP module with in-memory CRUD routing for /students.
// Note: In-memory records are reset whenever the server stops.

const http = require('http');

const PORT = 3000;

// In-memory array of student records
let students = [
  { id: 1, name: 'Aarav', age: 20 },
];

// Helper function to send a JSON response
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
}

// Helper function to collect and parse a JSON request body
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      if (!body) {
        return reject(new Error('Request body is empty'));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON format'));
      }
    });

    req.on('error', reject);
  });
}

// Create the HTTP server
const server = http.createServer(async (req, res) => {
  const { method } = req;
  const path = req.url.split('?')[0];

  // Match /students/{id} where id is a number
  const idMatch = path.match(/^\/students\/(\d+)$/);

  // 1. GET /students — Retrieve all students
  if (method === 'GET' && path === '/students') {
    return sendJSON(res, 200, students);
  }

  // 2. POST /students — Create a new student
  if (method === 'POST' && path === '/students') {
    try {
      const data = await readBody(req);

      if (typeof data.name !== 'string' || !data.name.trim() || typeof data.age !== 'number' || data.age <= 0) {
        return sendJSON(res, 400, { error: 'Valid name (string) and age (positive number) are required' });
      }

      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age,
      };

      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // 3. PUT /students/{id} — Update an existing student
  if (method === 'PUT' && idMatch) {
    const id = Number(idMatch[1]);
    const student = students.find((s) => s.id === id);

    if (!student) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }

    try {
      const data = await readBody(req);

      if (data.name === undefined && data.age === undefined) {
        return sendJSON(res, 400, { error: 'Provide name and/or age to update' });
      }
      if (data.name !== undefined && (typeof data.name !== 'string' || !data.name.trim())) {
        return sendJSON(res, 400, { error: 'Name must be a non-empty string' });
      }
      if (data.age !== undefined && (typeof data.age !== 'number' || data.age <= 0)) {
        return sendJSON(res, 400, { error: 'Age must be a positive number' });
      }

      if (data.name !== undefined) student.name = data.name.trim();
      if (data.age !== undefined) student.age = data.age;

      return sendJSON(res, 200, student);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // 4. DELETE /students/{id} — Delete a student
  if (method === 'DELETE' && idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      return sendJSON(res, 404, { error: 'Student not found' });
    }

    students.splice(index, 1);
    return sendJSON(res, 200, { message: 'Student deleted' });
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: 'Route not found' });
});

// Start listening
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
