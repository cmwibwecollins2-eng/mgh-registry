// Load environment variables
require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const methodOverride = require('method-override');

// Import database pool from models/database.js
// This uses PostgreSQL (pg) as configured in models/database.js
const db = require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'erms-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true in production with HTTPS
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Authentication middleware
function requireAuth(req, res, next) {
  if (req.session.userId) {
    return next();
  } else {
    res.redirect('/login');
  }
}

// Note: Database tables are created in models/database.js

// Routes
const authRoutes = require('./routes/auth');
const patientsRoutes = require('./routes/patients');
const doctorsRoutes = require('./routes/doctors');
const appointmentsRoutes = require('./routes/appointments');
const reportsRoutes = require('./routes/reports');

app.use('/', authRoutes);
app.use('/patients', requireAuth, patientsRoutes);
app.use('/doctors', requireAuth, doctorsRoutes);
app.use('/appointments', requireAuth, appointmentsRoutes);
app.use('/reports', requireAuth, reportsRoutes);

// Home route
app.get('/', requireAuth, (req, res) => {
  res.render('index');
});

// Static pages routes (no authentication required)
app.get('/privacy-policy', (req, res) => {
  res.render('privacy-policy');
});

app.get('/terms-of-service', (req, res) => {
  res.render('terms-of-service');
});

app.get('/help-support', (req, res) => {
  res.render('help-support');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
