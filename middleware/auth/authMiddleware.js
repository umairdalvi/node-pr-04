const auth = (requireAuth = true) => {
  return (req, res, next) => {

    if (requireAuth && !req.isAuthenticated()) return res.redirect('/auth/login');

    if (!requireAuth && req.isAuthenticated()) return res.redirect('/pages/dashboard');

    next();
  };
};

module.exports = auth;
