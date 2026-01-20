const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization',
        required: true,
    },
    customerEmail: {
        type: String,
        required: [true, 'Please add customer email'],
    },
    customerName: {
        type: String,
        required: false,
    },
    subject: {
        type: String,
        required: [true, 'Please add ticket subject'],
    },
    status: {
        type: String,
        enum: ['open', 'pending', 'closed'],
        default: 'open',
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'low',
    },
    sentiment: {
        type: String,
        enum: ['angry', 'neutral', 'happy'],
        default: 'neutral',
    },
    category: {
        type: String,
        enum: ['billing', 'login', 'bug', 'feature', 'other'],
        default: 'other',
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Ticket', ticketSchema);
