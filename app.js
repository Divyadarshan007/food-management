const express = require('express');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const session = require('express-session');
const path = require('path');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookie parser (required to read JWT from cookies)
app.use(cookieParser());

// Method override (for PUT and DELETE in HTML forms)
app.use(methodOverride('_method'));

// Session (only needed for connect-flash, not for auth)
app.use(session({
  secret: process.env.JWT_SECRET,
  resave: false,
  saveUninitialized: false
}));

// Flash messages
app.use(flash());

// Global locals for all views
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');

  // Set currentUser from JWT cookie on every request
  const token = req.cookies[process.env.COOKIE_NAME];
  if (token) {
    try {
      res.locals.currentUser = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      res.locals.currentUser = null;
    }
  } else {
    res.locals.currentUser = null;
  }
  next();
});

// DB connection
require('./config/db');

// Routes
app.use('/', require('./routes/authRoutes'));
app.use('/', require('./routes/menuRoutes'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
