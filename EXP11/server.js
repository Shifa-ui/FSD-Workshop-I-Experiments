// Experiment 10: Version Control and GitHub Submission
// Clean, modular Student REST API structured for GitHub submission.

import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import studentRoutes from './routes/studentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.status(200).send('Student API is running');
});
app.use('/students', studentRoutes);

// Connect to MongoDB, then start server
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
