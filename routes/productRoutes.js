// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authController = require('../controllers/authController');
const catchAsync = require('../utils/catchAsync');

// Special routes (must be placed before /:id to avoid conflicts)
router.route('/top-3-cheapest')
  .get(authController.protect, catchAsync(productController.getTop3Cheapest));

router.route('/product-category')
  .get(authController.protect, catchAsync(productController.getProductCategoryStats));

router.route('/bulk')
  .post(authController.protect, catchAsync(productController.createBulkProducts));

// Main CRUD routes
router.route('/')
  .get(authController.protect, catchAsync(productController.getAllProducts))
  .post(authController.protect, catchAsync(productController.createProduct));

router.route('/:id')
  .get(authController.protect, catchAsync(productController.getProduct))
  .patch(authController.protect, catchAsync(productController.updateProduct))
  .delete(
    authController.protect,
    authController.restrictTo('admin'),
    catchAsync(productController.deleteProduct)
  );

module.exports = router;