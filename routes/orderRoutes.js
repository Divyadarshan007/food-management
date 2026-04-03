const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { isLoggedIn } = require('../middleware/authMiddleware');

// All order routes are protected
router.use(isLoggedIn);

// Place order
router.post('/', orderController.placeOrder);

// My orders
router.get('/my', orderController.myOrders);

module.exports = router;
