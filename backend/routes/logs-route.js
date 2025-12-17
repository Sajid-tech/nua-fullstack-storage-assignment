const express = require('express');
const {  getLogsController } = require('../controllers/log-controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getLogsController);

module.exports = router;
