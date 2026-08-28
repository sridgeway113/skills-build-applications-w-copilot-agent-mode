import express, { Express } from 'express';
import mongoose from 'mongoose';

const app: Express = express();
const PORT = 8000;
const MONGODB_URI = 'mongodb://localhost:27017/octofit';

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
  });

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`OctoFit Backend Server is running on http://localhost:${PORT}`);
  console.log(`Frontend running on http://localhost:5173`);
  console.log(`MongoDB running on mongodb://localhost:27017`);
});
