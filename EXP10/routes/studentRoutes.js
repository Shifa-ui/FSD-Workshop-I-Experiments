import express from 'express';
import mongoose from 'mongoose';
import Student from '../models/Student.js';

const router = express.Router();

// POST /students — Create a new student
router.post('/', async (req, res) => {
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

// GET /students — Retrieve all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// PUT /students/:id — Update a student by ID
router.put('/:id', async (req, res) => {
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

// DELETE /students/:id — Delete a student by ID
router.delete('/:id', async (req, res) => {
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

export default router;
