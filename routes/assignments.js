const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Only logged-in users can create, edit or delete assignments.
function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.redirect('/auth/login');
}

// Show only the logged-in user's assignments.
router.get('/', async (req, res) => {
    try {
        const assignments = req.user
            ? await Assignment.find({ user: req.user._id }).sort({ dueDate: 1 })
            : [];

        res.render('assignments/index', {
            title: 'My Assignments',
            assignments
        });
    } catch (error) {
        res.status(500).send('Error loading assignments');
    }
});

// Show the create form.
router.get('/new', ensureAuthenticated, (req, res) => {
    res.render('assignments/new', { title: 'Add Assignment' });
});

// Create an assignment belonging to the logged-in user.
router.post('/', ensureAuthenticated, async (req, res) => {
    try {
        await Assignment.create({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            status: req.body.status,
            user: req.user._id
        });

        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to create assignment: ' + error.message);
    }
});

// Show the edit form only if this assignment belongs to the user.
router.get('/:id/edit', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('assignments/edit', {
            title: 'Edit Assignment',
            assignment
        });
    } catch (error) {
        res.status(400).send('Invalid assignment ID');
    }
});

// Update only an assignment owned by the logged-in user.
router.post('/:id/edit', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                title: req.body.title,
                course: req.body.course,
                dueDate: req.body.dueDate,
                description: req.body.description,
                status: req.body.status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to update assignment');
    }
});

// Delete only an assignment owned by the logged-in user.
router.post('/:id/delete', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments');
    } catch (error) {
        res.status(400).send('Unable to delete assignment');
    }
});

module.exports = router;
