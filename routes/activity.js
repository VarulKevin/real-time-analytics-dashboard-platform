const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/activityController');

router.get('/', auth, controller.getLogs);

module.exports = router;