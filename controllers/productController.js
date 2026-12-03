// controllers/productController.js
const Product = require('../models/productModel');

// GET /api/products          - get all products
// GET /api/products?name=kw  - find products whose name contains "kw" (case-insensitive)
exports.getAllProducts = async (req, res) => {
  try {
    const kw = req.query.name;
    let data;
    if (kw) {
      data = await Product.find({ name: { $regex: kw, $options: 'i' } });
    } else {
      data = await Product.find();
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/:id - get a single product by id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/products - add a new product
exports.addProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/products/:id - update a product by id
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/products/:id - remove one product by id
exports.deleteProductById = async (req, res) => {
  try {
    const removed = await Product.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product removed successfully', product: removed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/products - remove all products
exports.deleteAllProducts = async (req, res) => {
  try {
    await Product.deleteMany({});
    res.json({ message: 'All products have been removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
