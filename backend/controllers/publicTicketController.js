const Ticket = require('../models/Ticket');
const Organization = require('../models/Organization');
const { analyzeTicket } = require('../utils/aiService');

// @desc    Create ticket from public customer portal (no auth required)
// @route   POST /api/tickets/public
// @access  Public
const createPublicTicket = async (req, res) => {
    try {
        const { customerName, customerEmail, subject, description } = req.body;

        // Get the first organization (or you can add organization selection logic)
        const organization = await Organization.findOne();

        if (!organization) {
            return res.status(400).json({ message: 'No organization found. Please contact support.' });
        }

        // Analyze ticket with AI
        const analysis = analyzeTicket(subject, description);

        const ticket = await Ticket.create({
            organizationId: organization._id,
            customerEmail,
            customerName, // Add this field to schema if not exists
            subject,
            status: 'open',
            priority: analysis.priority,
            sentiment: analysis.sentiment,
            category: analysis.category,
        });

        // Increment AI usage count
        organization.aiUsageCount += 1;
        await organization.save();

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPublicTicket,
};
