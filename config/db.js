// config/db.js - MongoDB connection configuration
const mongoose = require('mongoose');

// Connection string (connection URI) for the Marketplace database
const CONNECTION_URI = 'mongodb://127.0.0.1:27017/Marketplace';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(CONNECTION_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
module.exports.CONNECTION_URI = CONNECTION_URI;
