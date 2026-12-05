const mongoose = require('mongoose');

const studentsSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);
module.exports = mongoose.model('Student', studentsSchema);