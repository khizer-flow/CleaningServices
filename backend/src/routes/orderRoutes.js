const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// @route   POST api/orders
// @desc    Create a new order
// @access  Public
router.post('/', orderController.createOrder);

// @route   GET api/orders
// @desc    Get all orders (Admin)
// @access  Public (should be protected in prod)
router.get('/', orderController.getAllOrders);

// @route   GET api/orders/:id
// @desc    Get order by ID (for tracking)
// @access  Public
router.get('/:id', orderController.getUserOrders);

// @route   PATCH api/orders/:id/status
// @desc    Update order status
// @access  Public (should be protected in prod)
router.patch('/:id/status', orderController.updateStatus);

module.exports = router;
