require('dotenv').config();



const express = require('express');



const path = require('path');




const mongoose = require('mongoose');

const indexRouter = require('./routes/index');

const assignmentsRouter = require('./routes/assignments');

const app = express();

// This will connect to MongoDB Atlas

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

// Application routes

app.use('/', indexRouter);

app.use('/assignments', assignmentsRouter);

// 404 handler

app.use((req, res) => {

    res.status(404).send('Page not found');

});

module.exports = app;
