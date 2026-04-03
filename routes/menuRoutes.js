const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { isLoggedIn } = require('../middleware/authMiddleware');

// Customer home page — protected
router.get('/', isLoggedIn, menuController.getHome);

module.exports = router;
