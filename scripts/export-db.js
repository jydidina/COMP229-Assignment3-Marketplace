// scripts/export-db.js - export live DB snapshot for the MongoDB evidence panel
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

(async () => {
  await connectDB();
  const products = await Product.find().lean();
  const categories = await Category.find().lean();
  const out = {
    db: 'Marketplace',
    uri: 'mongodb://127.0.0.1:27017/Marketplace',
    collections: [
      {
        name: 'product',
        count: products.length,
        schema: [['name', 'String'], ['description', 'String'], ['price', 'Number'], ['quantity', 'Number'], ['category', 'String']],
        docs: products
      },
      {
        name: 'categories',
        count: categories.length,
        schema: [['name', 'String']],
        docs: categories
      }
    ]
  };
  fs.writeFileSync(path.join(__dirname, '..', '.shots', 'db.json'), JSON.stringify(out, null, 2));
  console.log('db snapshot saved:', products.length, 'products,', categories.length, 'categories');
  await mongoose.connection.close();
  process.exit(0);
})();
