const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const PORT = process.env.PORT || 5000;
dotenv.config();

const authRoutes = require('./src/routes/authRoutes');
const contactRoutes = require('./src/routes/contactRoutes');
const bookingRoutes = require('./src/routes/bookingRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health route
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Dominusoft Hotel API is running' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/bookings', bookingRoutes);

// Lidhje LOKALE me MongoDB
const MONGO_URI = "mongodb://127.0.0.1:27017/dominusoft";

console.log("Mongo_URI:", MONGO_URI);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
