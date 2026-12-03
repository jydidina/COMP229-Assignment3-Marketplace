// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');

// REST API endpoints (match the assignment overview)
router.get('/products', ctrl.getAllProducts);            // GET    /api/products        - all products / ?name=kw search
router.get('/products/:id', ctrl.getProductById);        // GET    /api/products/:id    - product by id
router.post('/products', ctrl.addProduct);               // POST   /api/products        - add new product
router.put('/products/:id', ctrl.updateProduct);         // PUT    /api/products/:id    - update by id
router.delete('/products/:id', ctrl.deleteProductById);  // DELETE /api/products/:id    - remove one by id
router.delete('/products', ctrl.deleteAllProducts);       // DELETE /api/products        - remove all products

module.exports = router;
