require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('./config/passport');

const indexRouter = require('./routes/index');
const assignmentsRouter = require('./routes/assignments');
const authRouter = require('./routes/auth');
const apiAssignmentsRouter = require('./routes/api/assignments');

const app = express();

// Trust Render's proxy when deployed
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to TaskTrack MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Configure EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    }
}));

// Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// Make the logged-in user available in EJS views
app.use((req, res, next) => {
    res.locals.currentUser = req.user || null;
    next();
});

// Application routes
app.use('/', indexRouter);
app.use('/auth', authRouter);
app.use('/assignments', assignmentsRouter);
app.use('/api/assignments', apiAssignmentsRouter);


// Serve the Angular dashboard
const angularPath = path.join(__dirname, 'frontend/dist/frontend/browser');

app.use('/dashboard', express.static(angularPath));

app.get('/dashboard/*', (req, res) => {
    res.sendFile(path.join(angularPath, 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).send('Page not found');
});

module.exports = app;
