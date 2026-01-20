const mongoose = require('mongoose');

const organizationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add an organization name'],
        trim: true,
    },
    plan: {
        type: String,
        enum: ['free', 'pro'],
        default: 'free',
    },
    aiUsageCount: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Organization', organizationSchema);
