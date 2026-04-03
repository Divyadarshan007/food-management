const jwt = require('jsonwebtoken');

// Protect routes — user must be logged in
const isLoggedIn = (req, res, next) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME];

    if (!token) {
      req.flash('error', 'Please login first');
      return res.redirect('/login');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    res.locals.currentUser = decoded;
    next();
  } catch (err) {
    res.clearCookie(process.env.COOKIE_NAME);
    req.flash('error', 'Session expired. Please login again.');
    return res.redirect('/login');
  }
};

// Admin-only access — must be used AFTER isLoggedIn
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  req.flash('error', 'Access denied. Admins only.');
  return res.redirect('/');
};

module.exports = { isLoggedIn, isAdmin };
