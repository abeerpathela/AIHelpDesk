const express = require('express');
const router = express.Router();
const { createPublicTicket } = require('../controllers/publicTicketController');

// Public route - no authentication required
router.post('/public', createPublicTicket);

module.exports = router;
