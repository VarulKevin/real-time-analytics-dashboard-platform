const express = require('express');
const router = express.Router();

const controller = require('../controllers/authController');

// ✅ these must be functions
router.post('/register', controller.register);
router.post('/login', controller.login);

module.exports = router;