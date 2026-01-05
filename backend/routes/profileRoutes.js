const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, profileController.getProfile);
router.post('/', auth, profileController.upsertProfile);
router.delete('/', auth, profileController.deleteProfile);

module.exports = router;
