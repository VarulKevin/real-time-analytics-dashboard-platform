const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/', auth, controller.getUsers);
router.delete('/:id', auth, controller.deleteUser);

module.exports = router;