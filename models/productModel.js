// models/productModel.js - Mongoose model for the "product" collection
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  category: { type: String, required: true }
});

// Explicit collection name: product (matches the assignment requirement)
module.exports = mongoose.model('Product', productSchema, 'product');
