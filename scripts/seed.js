// scripts/seed.js - insert sample categories and products into Marketplace DB
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/categoryModel');
const Product = require('../models/productModel');

const seed = async () => {
  await connectDB();

  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    await Category.insertMany([
      { name: 'Men' },
      { name: 'Women' },
      { name: 'teens' }
    ]);
    console.log('Categories inserted: Men, Women, teens');
  } else {
    console.log('Categories already exist, skipped.');
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany([
      { name: 'Classic Cotton T-Shirt', description: 'Soft breathable cotton tee', price: 29.99, quantity: 50, category: 'Men' },
      { name: "Women's Summer Skirt", description: 'Lightweight A-line skirt', price: 39.99, quantity: 30, category: 'Women' },
      { name: 'Teens Casual Hoodie', description: 'Pullover hoodie for teenagers', price: 45.99, quantity: 20, category: 'teens' },
      { name: 'Men Slim-fit Jeans', description: 'Slim-fit denim jeans', price: 59.99, quantity: 25, category: 'Men' }
    ]);
    console.log('Sample products inserted.');
  } else {
    console.log('Products already exist, skipped.');
  }

  const cats = await Category.find();
  const prods = await Product.find();
  console.log('categories:', cats.length, '| products:', prods.length);
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
