// models/categoryModel.js - Mongoose model for the "categories" collection
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true }
});

module.exports = mongoose.model('Category', categorySchema, 'categories');
