const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    grade: { type: Number, required: true },
    exam_date: { type: Date, default: Date.now },
    teacher: String,
    studentId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Student', 
        required: true 
    }
});

module.exports = mongoose.model('Exam', examSchema);