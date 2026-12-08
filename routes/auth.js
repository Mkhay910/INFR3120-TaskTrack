const express = require('express');
const router = express.Router();
const passport = require('../config/passport');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Registration page
router.get('/register', (req, res) => {
    res.render('auth/register', { title: 'Register', error: null });
});

// Create local account
router.post('/register', async (req, res) => {
    try {
        const displayName = req.body.displayName.trim();
        const email = req.body.email.trim().toLowerCase();
        const password = req.body.password;

        if (!displayName || !email || !password || password.length < 8) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'Enter your name, email and a password of at least 8 characters.'
            });
        }

        const existing = await User.findOne({
            provider: 'local',
            providerId: email
        });

        if (existing) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'An account with this email already exists. Please log in.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            provider: 'local',
            providerId: email,
            displayName,
            email,
            password: hashedPassword
        });

        req.login(user, (error) => {
            if (error) return res.status(500).send('Login failed.');
            res.redirect('/assignments');
        });
    } catch (error) {
        console.error(error);
        res.status(400).render('auth/register', {
            title: 'Register',
            error: 'Could not create your account. Please try again.'
        });
    }
});

// Login page
router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Login', error: null });
});

// Authenticate local account
router.post('/login', async (req, res) => {
    try {
        const email = req.body.email.trim().toLowerCase();
        const password = req.body.password;

        const user = await User.findOne({
            provider: 'local',
            providerId: email
        }).select('+password');

        if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).render('auth/login', {
                title: 'Login',
                error: 'Invalid email or password.'
            });
        }

        req.login(user, (error) => {
            if (error) return res.status(500).send('Login failed.');
            res.redirect('/assignments');
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('auth/login', {
            title: 'Login',
            error: 'Something went wrong. Please try again.'
        });
    }
});

// Google login
router.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/auth/login' }),
    (req, res) => res.redirect('/assignments')
);

// GitHub login
router.get('/github', passport.authenticate('github'));

router.get('/github/callback',
    passport.authenticate('github', { failureRedirect: '/auth/login' }),
    (req, res) => res.redirect('/assignments')
);

// Logout
router.get('/logout', (req, res, next) => {
    req.logout((error) => {
        if (error) return next(error);
        req.session.destroy(() => res.redirect('/'));
    });
});

router.get('/login-failed', (req, res) => {
    res.status(401).send('Authentication failed. Please try again.');
});

module.exports = router;
