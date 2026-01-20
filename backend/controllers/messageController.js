const Message = require('../models/Message');
const Ticket = require('../models/Ticket');
const User = require('../models/User');

// @desc    Get messages for a ticket
// @route   GET /api/messages/:ticketId
// @access  Private
const getMessages = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const ticket = await Ticket.findById(req.params.ticketId);

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.organizationId.toString() !== user.organizationId.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const messages = await Message.find({ ticketId: req.params.ticketId });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a message to a ticket
// @route   POST /api/messages
// @access  Private
const addMessage = async (req, res) => {
    try {
        const { ticketId, content } = req.body;
        const user = await User.findById(req.user.id);
        const ticket = await Ticket.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.organizationId.toString() !== user.organizationId.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const message = await Message.create({
            ticketId,
            sender: 'agent', // Simplified: assume logged in user is always agent here
            content,
        });

        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getMessages,
    addMessage,
};
