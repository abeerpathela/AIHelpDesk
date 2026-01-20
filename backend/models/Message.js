const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    ticketId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Ticket',
        required: true,
    },
    sender: {
        type: String,
        enum: ['customer', 'agent', 'ai'],
        required: true,
    },
    content: {
        type: String,
        required: [true, 'Please add message content'],
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Message', messageSchema);
