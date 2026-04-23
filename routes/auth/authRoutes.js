const {
  renderSignup,
  renderLogin,
  logout,
  signup,
  renderChangePassword,
  changePassword,
  renderForgotPassword,
  forgotPassword,
  verifyOtp,
  resetPassword
} = require('../../controllers/auth/authController');
const auth = require('../../middleware/auth/authMiddleware');
const passportAuth = require('../../middleware/auth/passportAuth');

const authRouter = require('express').Router();

authRouter.get('/signup', auth(false), renderSignup);
authRouter.post('/signup', signup);

authRouter.get('/login', auth(false), renderLogin);
authRouter.post(
  '/login',
  passportAuth.authenticate('local', {
    successRedirect: '/pages/dashboard',
    failureRedirect: '/auth/login'
  })
);

authRouter.get('/logout', logout);

authRouter.get('/changePassword', auth(true), renderChangePassword);
authRouter.post('/changePassword', changePassword);

authRouter.get('/forgotPassword', renderForgotPassword);
authRouter.post('/forgotPassword', forgotPassword);

authRouter.post('/verifyOtp', verifyOtp);
authRouter.post('/resetPassword', resetPassword);

module.exports = { authRouter };
