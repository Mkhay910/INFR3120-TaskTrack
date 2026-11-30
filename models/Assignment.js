
const mongoose = require('mongoose');

// This is structure of each assignment
const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    description: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default: 'Pending'
    }
}, { timestamps: true });

// this will export the Assignment model i believe 
module.exports = mongoose.model('Assignment', assignmentSchema);

