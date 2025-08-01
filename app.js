require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');

const Supply = require('./models/Supply');
const Admin = require('./models/Admin');
const SupplyDisruptionPredictor = require('./ai_predictor');
const passport = require('./config/passport');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret'; // Change for production

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/supply_ai_app');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your_session_secret_here',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true in production with HTTPS
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Auth Middleware
function requireAuth(req, res, next) {
  const token = req.cookies.token;
  if (!token && !req.user) return res.redirect('/login');
  if (req.user) return next(); // Passport session
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

// Google OAuth routes
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Create JWT token for session consistency
    const token = jwt.sign({ 
      id: req.user._id, 
      username: req.user.username,
      email: req.user.email 
    }, JWT_SECRET, { expiresIn: '2h' });
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/dashboard');
  }
);

// Login Page
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ $or: [{ username }, { email: username }] });
  if (!admin || !admin.password || !(await bcrypt.compare(password, admin.password))) {
    return res.render('login', { error: 'Invalid credentials!' });
  }
  const token = jwt.sign({ 
    id: admin._id, 
    username: admin.username,
    email: admin.email 
  }, JWT_SECRET, { expiresIn: '2h' });
  res.cookie('token', token, { httpOnly: true });
  res.redirect('/dashboard');
});

// Dashboard: View supplies and prediction
app.get('/dashboard', requireAuth, async (req, res) => {
  const supplies = await Supply.find().sort({ expected_delivery_date: 1 }).limit(1000);
  const predictor = new SupplyDisruptionPredictor();
  const predictions = predictor.predict(supplies);
  
  // Get user info from JWT or Passport session
  let user = req.user;
  if (req.cookies.token && !user) {
    try {
      user = jwt.verify(req.cookies.token, JWT_SECRET);
    } catch (e) {
      // Token verification failed, user will be null
    }
  }
  
  res.render('dashboard', { supplies, predictions, user });
});

// Add Supply Page
app.get('/add-supply', requireAuth, (req, res) => {
  let user = req.user;
  if (req.cookies.token && !user) {
    try {
      user = jwt.verify(req.cookies.token, JWT_SECRET);
    } catch (e) {}
  }
  res.render('add-supply', { error: null, user });
});

app.post('/add-supply', requireAuth, async (req, res) => {
  let user = req.user;
  if (req.cookies.token && !user) {
    try {
      user = jwt.verify(req.cookies.token, JWT_SECRET);
    } catch (e) {}
  }
  try {
    await Supply.create(req.body);
    res.redirect('/dashboard');
  } catch (e) {
    res.render('add-supply', { error: 'Error adding supply.', user });
  }
});

// Predict Page (manual trigger)
app.get('/predict', requireAuth, async (req, res) => {
  let user = req.user;
  if (req.cookies.token && !user) {
    try {
      user = jwt.verify(req.cookies.token, JWT_SECRET);
    } catch (e) {}
  }
  const supplies = await Supply.find().limit(1000);
  res.render('predict', { supplies, predictions: null, user });
});

app.post('/predict', requireAuth, async (req, res) => {
  let user = req.user;
  if (req.cookies.token && !user) {
    try {
      user = jwt.verify(req.cookies.token, JWT_SECRET);
    } catch (e) {}
  }
  const supplies = await Supply.find().limit(1000);
  const predictor = new SupplyDisruptionPredictor();
  const predictions = predictor.predict(supplies);
  res.render('predict', { supplies, predictions, user });
});

app.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) console.error(err);
  });
  res.clearCookie('token');
  res.redirect('/login');
});

app.get('/', (req, res) => res.redirect('/dashboard'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));