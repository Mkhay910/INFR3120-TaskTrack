const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Protect routes that change assignment data
function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/');
}

// READ: Anyone can view assignments
router.get('/', async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ dueDate: 1 });
        res.render('assignments/index', {
            title: 'My Assignments',
            assignments
        });
    } catch (error) {
        res.status(500).send('Error loading assignments');
    }
});

// CREATE: Show form
router.get('/new', ensureAuthenticated, (req, res) => {
    res.render('assignments/new', { title: 'Add Assignment' });
});

// CREATE: Save assignment
router.post('/', ensureAuthenticated, async (req, res) => {
    try {
        await Assignment.create({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            status: req.body.status
        });
        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to create assignment: ' + error.message);
    }
});

// UPDATE: Show edit form
router.get('/:id/edit', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) return res.status(404).send('Assignment not found');
        res.render('assignments/edit', {
            title: 'Edit Assignment',
            assignment
        });
    } catch (error) {
        res.status(400).send('Invalid assignment ID');
    }
});

// UPDATE: Save changes
router.post('/:id/edit', ensureAuthenticated, async (req, res) => {
    try {
        await Assignment.findByIdAndUpdate(req.params.id, {
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            status: req.body.status
        }, { runValidators: true });
        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to update assignment');
    }
});

// DELETE
router.post('/:id/delete', ensureAuthenticated, async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to delete assignment');
    }
});

module.exports = router;
