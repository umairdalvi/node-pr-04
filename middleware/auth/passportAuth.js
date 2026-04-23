const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const User = require('../../models/auth/user');

passport.use(
  new LocalStrategy(async (username, password, next) => {
    try {
      const user = await User.findOne({ username });

      if (!user) {
        return next(null, false, { message: 'User does not exist' });
      }

      const passwordVerified = await bcrypt.compare(password, user.password);

      if (!passwordVerified) {
        return next(null, false, { message: 'Invalid password' });
      }

      return next(null, user);
    } catch (error) {
      return next(error);
    }
  })
);

passport.serializeUser((user, next) => {
  next(null, user.id);
});

passport.deserializeUser(async (id, next) => {
  try {
    const user = await User.findById(id);
    next(null, user);
  } catch (error) {
    next(error);
  }
});

module.exports = passport;
