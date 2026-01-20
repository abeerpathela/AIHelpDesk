const express = require('express');
const router = express.Router();
const {
    getTickets,
    createTicket,
    getTicket,
    updateTicketStatus,
} = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getTickets)
    .post(protect, createTicket);

router.route('/:id')
    .get(protect, getTicket);

router.route('/:id/status')
    .patch(protect, updateTicketStatus);

module.exports = router;
