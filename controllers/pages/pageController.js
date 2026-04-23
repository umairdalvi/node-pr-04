const User = require('../../models/auth/user');
const fs = require('fs');

const renderDashboard = (req, res) => {
  const { name, username, avatar } = req.user;
  res.render('pages/dashboard', { user: { name, username, avatar } });
};

const renderProfile = (req, res) => {
  const { name, username, email, avatar, phone, role, location, bio } = req.user;
  res.render('pages/profile', {
    user: {
      name,
      username,
      email,
      avatar,
      phone,
      role,
      location,
      bio
    }
  });
};

const uploadProfileImage = async (req, res) => {
  try {
    const userId = req.user.id;

    const { avatar: avatarPath } = await User.findById(userId).select('avatar -_id');

    if (avatarPath) {
      fs.unlink(`.${avatarPath}`, err => {
        if (err) console.log(err);
      });
    }

    const filePath = '/uploads/' + req.file.filename;

    await User.findByIdAndUpdate(userId, { avatar: filePath });

    res.redirect('/pages/profile');
  } catch (error) {
    console.log('Error:' + error);
  }
};

const updateUserInfo = async (req, res) => {
  try {
    const userId = req.user.id;

    await User.findByIdAndUpdate(userId, { ...req.body });

    res.redirect('/pages/profile');
  } catch (error) {
    console.log('Error:' + error);
  }
};

module.exports = { renderDashboard, renderProfile, uploadProfileImage, updateUserInfo };
