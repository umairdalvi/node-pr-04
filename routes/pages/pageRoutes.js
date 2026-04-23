const {
  renderDashboard,
  renderProfile,
  uploadProfileImage,
  updateUserInfo
} = require('../../controllers/pages/pageController');
const auth = require('../../middleware/auth/authMiddleware');
const { upload } = require('../../middleware/upload/uploadMiddleware');
const passportAuth = require('../../middleware/auth/passportAuth');

const pageRouter = require('express').Router();

pageRouter.get('/dashboard', auth(true), renderDashboard);
pageRouter.get('/profile', auth(true), renderProfile);

pageRouter.post('/profile/upload', upload.single('avatar'), uploadProfileImage);
pageRouter.post('/profile/update', auth(true), updateUserInfo);

module.exports = { pageRouter };
