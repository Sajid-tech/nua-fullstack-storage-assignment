const express = require('express');
const { registerUserController, loginUserController, logoutController, getMeController } = require('../controllers/auth-controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerUserController);
router.post('/login', loginUserController);
router.get('/logout', logoutController);
router.get('/me', protect, getMeController);

module.exports = router;
