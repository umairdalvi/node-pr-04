const bcrypt = require('bcrypt');
const User = require('../../models/auth/user');
const otpGen = require('otp-generator');
const transporter = require('../../middleware/nodemailer/transporter');

const renderSignup = (req, res) => {
  res.render('auth/signup');
};

const renderLogin = (req, res) => {
  res.render('auth/login');
};

const renderChangePassword = (req, res) => {
  const user = req.user;
  res.render('auth/changePassword', { user });
};

const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });

    if (existingUser) {
      console.log('Error: User already exists');
      return res.render('auth/signup');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await User.create({ ...req.body, password: passwordHash });

    res.redirect('/auth/login');
  } catch (error) {
    console.log(error);
  }
};

const logout = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/auth/login');
  });
};

const changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { password: existingPassword } = await User.findById(userId).select('password -_id');

    const { password, passwordNew, passwordConfirm } = req.body;

    if (!password) {
      return res.redirect('/auth/resetPassword');
    }

    if (passwordNew !== passwordConfirm) {
      return res.redirect('/auth/resetPassword');
    }

    const currentPassValid = await bcrypt.compare(password, existingPassword);

    if (!currentPassValid) {
      return res.redirect('/auth/resetPassword');
    }

    const newPassHash = await bcrypt.hash(passwordNew, 12);

    await User.findByIdAndUpdate(userId, { password: newPassHash });
    console.log('Pass Update OK');

    req.logout(err => {
      if (err) {
        console.log(`Error: ${err}`);
        return res.redirect('/auth/resetPassword');
      }
      res.redirect('/auth/login');
    });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};

const renderForgotPassword = (req, res) => {
  res.render('auth/forgotPassword');
};

const forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;

    const user = await User.findOne({ username }).select('email');
    if (!user) return res.redirect('/auth/forgotPassword');

    const otp = otpGen.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });

    await User.findByIdAndUpdate(user.id, { otp });

    await transporter.sendMail({
      from: process.env.NODEMAILER_EMAIL,
      to: user.email,
      subject: 'Password reset OTP',
      text: `Your password reset OTP: ${otp}`
    });

    return res.render(`auth/verifyOtp`, { user });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};

const verifyOtp = async (req, res) => {
  const { userId, otp } = req.body;

  const user = await User.findById(userId).select('otp email');

  const otpValid = user.otp === Number(otp);

  if (!otpValid) return res.render('auth/verifyOtp', { user });

  return res.render('auth/resetPassword', { userId });
};

const resetPassword = async (req, res) => {
  const { userId, password, passwordConfirm } = req.body;

  if (!password === passwordConfirm) return res.render('auth/verifyOtp', { ...req.body });

  const hashedPassword = await bcrypt.hash(password, 12);

  await User.findByIdAndUpdate(userId, { password: hashedPassword, otp: null });

  return res.redirect('/auth/login');
};

module.exports = {
  renderSignup,
  renderLogin,
  renderChangePassword,
  renderForgotPassword,
  signup,
  logout,
  changePassword,
  forgotPassword,
  verifyOtp,
  resetPassword
};
