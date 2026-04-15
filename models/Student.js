const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    pib: { type: String, required: true },       
    faculty: { type: String, required: true },   
    group: { type: String, required: true },     
    ticket_number: { type: String, unique: true } 
});

module.exports = mongoose.model('Student', studentSchema);