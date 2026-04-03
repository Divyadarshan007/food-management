const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isLoggedIn, isAdmin } = require('../middleware/authMiddleware');

// All admin routes are protected
router.use(isLoggedIn, isAdmin);

// Dashboard
router.get('/', adminController.dashboard);

// Menu CRUD
router.get('/menu', adminController.getMenuPage);
router.post('/menu', adminController.addMenuItem);
router.get('/menu/:id/edit', adminController.getEditForm);
router.put('/menu/:id', adminController.updateMenuItem);
router.delete('/menu/:id', adminController.deleteMenuItem);

// Orders
router.get('/orders', adminController.getAllOrders);
router.post('/orders/:id/status', adminController.updateOrderStatus);

module.exports = router;
