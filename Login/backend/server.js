// Simple Express server for authentication
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');

dotenv.config();
const app = express();

// Connect to MongoDB database
connectDB();

// Allow frontend requests and parse JSON bodies
app.use(cors());
app.use(express.json());

// API routes for auth
app.use('/api/auth', authRoutes);

// A welcome route to verify server works
app.get('/', (req, res) => {
  res.send({ message: 'Student Auth API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
