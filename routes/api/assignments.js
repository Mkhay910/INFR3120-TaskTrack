const express = require('express');
const router = express.Router();
const Assignment = require('../../models/Assignment');

function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }

    return res.status(401).json({ message: 'Please log in first.' });
}

// Get the logged-in user's assignments
router.get('/', ensureAuthenticated, async (req, res) => {
    try {
        const assignments = await Assignment.find({
            user: req.user._id
        }).sort({ dueDate: 1 });

        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: 'Unable to load assignments.' });
    }
});

// Create an assignment
router.post('/', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.create({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            status: req.body.status,
            user: req.user._id
        });

        res.status(201).json(assignment);
    } catch (error) {
        res.status(400).json({ message: 'Unable to create assignment.' });
    }
});

// Update an assignment owned by the logged-in user
router.put('/:id', ensureAuthenticated, async (req, res) => {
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
            return res.status(404).json({ message: 'Assignment not found.' });
        }

        res.json(assignment);
    } catch (error) {
        res.status(400).json({ message: 'Unable to update assignment.' });
    }
});

// Delete an assignment owned by the logged-in user
router.delete('/:id', ensureAuthenticated, async (req, res) => {
    try {
        const assignment = await Assignment.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!assignment) {
            return res.status(404).json({ message: 'Assignment not found.' });
        }

        res.json({ message: 'Assignment deleted successfully.' });
    } catch (error) {
        res.status(400).json({ message: 'Unable to delete assignment.' });
    }
});

module.exports = router;
