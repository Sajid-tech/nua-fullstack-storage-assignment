const express = require('express');
const { uploadFilesController, getFilesController, shareFileConfigController, createLinkController, deleteFileController, accessLinkController } = require('../controllers/file-controller');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.use(protect); 

router.post('/upload', upload.array('files'), uploadFilesController);
router.get('/', getFilesController);
router.post('/:id/share', shareFileConfigController);
router.post('/:id/link', createLinkController);
router.delete('/:id', deleteFileController);
router.get('/shared/:token', accessLinkController);

module.exports = router;
