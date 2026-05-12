const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const controller = require('../controllers/sessionController');

router.get('/', auth, controller.getSessions);

module.exports = router;