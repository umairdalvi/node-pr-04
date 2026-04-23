require('dotenv').config();
const express = require('express');
const db = require('./config/db.config');
const cookieParser = require('cookie-parser');

const { authRouter } = require('./routes/auth/authRoutes');
const { pageRouter } = require('./routes/pages/pageRoutes');
const passport = require('./middleware/auth/passportAuth');
const session = require('express-session');

const port = process.env.PORT || 4000;

db();

const app = express();

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRouter);
app.use('/pages', pageRouter);

app.get('/', (req, res) => {
  res.redirect('/pages/dashboard');
});

app.listen(port, () => {
  console.log(
    `=========================================
Server running at http://localhost:${port}
=========================================`
  );
});
