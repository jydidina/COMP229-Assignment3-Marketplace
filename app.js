// app.js - Express application entry
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const Product = require('./models/productModel');

const app = express();

// Connect to MongoDB (Marketplace database)
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// EJS view engine
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// REST API routes
app.use('/api', productRoutes);

// Webpage: render all products in an EJS page (assignment section 5)
app.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.render('index', {
      products,
      studentName: 'DinaJY',
      studentId: '2024111534'
    });
  } catch (err) {
    res.status(500).send('Failed to load products: ' + err.message);
  }
});

module.exports = app;
