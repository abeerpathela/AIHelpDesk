const express = require('express');
const router = express.Router();
const {
    getMessages,
    addMessage,
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:ticketId')
    .get(protect, getMessages);

router.route('/')
    .post(protect, addMessage);

module.exports = router;
