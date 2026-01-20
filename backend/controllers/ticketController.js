const Ticket = require('../models/Ticket');
const User = require('../models/User');
const Organization = require('../models/Organization');
const { analyzeTicket } = require('../utils/aiService');

// @desc    Get user tickets
// @route   GET /api/tickets
// @access  Private
const getTickets = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const tickets = await Ticket.find({ organizationId: user.organizationId }).sort({ createdAt: -1 });
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get ticket by ID
// @route   GET /api/tickets/:id
// @access  Private
const getTicket = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.organizationId.toString() !== user.organizationId.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.status(200).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private
const createTicket = async (req, res) => {
    try {
        const { customerEmail, subject, description } = req.body;
        const user = await User.findById(req.user.id);

        if (!customerEmail || !subject) {
            return res.status(400).json({ message: 'Please add email and subject' });
        }

        // AI Analysis
        const { category, sentiment } = analyzeTicket(subject, description || '');

        // Increment AI Usage
        await Organization.findByIdAndUpdate(user.organizationId, {
            $inc: { aiUsageCount: 1 }
        });

        const ticket = await Ticket.create({
            organizationId: user.organizationId,
            customerEmail,
            subject,
            status: 'open',
            priority: sentiment === 'angry' ? 'high' : 'medium',
            category,
            sentiment,
        });

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update ticket status
// @route   PATCH /api/tickets/:id/status
// @access  Private
const updateTicketStatus = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.organizationId.toString() !== user.organizationId.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        ticket.status = req.body.status;
        await ticket.save();

        res.status(200).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTickets,
    getTicket,
    createTicket,
    updateTicketStatus,
};
