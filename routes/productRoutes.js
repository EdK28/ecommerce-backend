const express = require('express');
const productController = require('../controllers/productController');
const router = express.Router();

router.post('/products', productController.createProduct);
router.get('/products', productController.getAllProducts);
router.get('/products/:id', productController.getProductbyId);
router.get('/products/category/:category', productController.getProductbyCategory);
router.put('/products/:id', productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);

module.exports = router;