// Experiment 9: Developing a REST API Using Express and MongoDB
// Endpoints: POST /students, GET /students, PUT /students/:id, DELETE /students/:id

import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Define Mongoose Student schema with validation rules
const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, 'rollNo is required'],
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'age is required'],
      min: [1, 'age must be at least 1'],
      max: [120, 'age must be at most 120'],
    },
    branch: {
      type: String,
      required: [true, 'branch is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

// Create Student model from schema
const Student = mongoose.model('Student', studentSchema);

// Health / welcome route
app.get('/', (req, res) => {
  res.status(200).send('Student API is running');
});

// 1. POST /students — Create a new student
app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this rollNo already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Failed to create student' });
  }
});

// 2. GET /students — Retrieve all students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// 3. PUT /students/:id — Update a student by ID
app.put('/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json(updatedStudent);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this rollNo already exists' });
    }
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Failed to update student' });
  }
});

// 4. DELETE /students/:id — Delete a student by ID
app.delete('/students/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student deleted' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to delete student' });
  }
});

// Connect to MongoDB first, then start the server
async function startServer() {
  if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI is missing in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

startServer();
