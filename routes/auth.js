const express = require('express');
const router = express.Router();
const passport = require('../config/passport');

// Google login
router.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/login-failed'
    }),
    (req, res) => {
        res.redirect('/assignments');
    }
);

// GitHub login
router.get('/github',
    passport.authenticate('github')
);

router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/login-failed'
    }),
    (req, res) => {
        res.redirect('/assignments');
    }
);

// Logout
router.get('/logout', (req, res, next) => {
    req.logout((error) => {
        if (error) return next(error);
        res.redirect('/');
    });
});

router.get('/login-failed', (req, res) => {
    res.status(401).send('Authentication failed. Please try again.');
});

module.exports = router;
