
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

// Save the user's database ID in the session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Retrieve the user from MongoDB
passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error);
    }
});

// Google Authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await User.findOneAndUpdate(
            {
                provider: 'google',
                providerId: profile.id
            },
            {
                provider: 'google',
                providerId: profile.id,
                displayName: profile.displayName,
                email: profile.emails?.[0]?.value || ''
            },
            {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true
            }
        );

        done(null, user);
    } catch (error) {
        done(error);
    }
}));

// GitHub Authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL || 'http://localhost:3000/auth/github/callback',
    scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await User.findOneAndUpdate(
            {
                provider: 'github',
                providerId: profile.id
            },
            {
                provider: 'github',
                providerId: profile.id,
                displayName: profile.displayName || profile.username,
                email: profile.emails?.[0]?.value || ''
            },
            {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true
            }
        );

        done(null, user);
    } catch (error) {
        done(error);
    }
}));

module.exports = passport;

