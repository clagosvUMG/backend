const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, ticketController.getAllTickets);
router.get('/:id', verifyToken, ticketController.getTicketById);
router.post('/', verifyToken, ticketController.createTicket);
router.put('/:id', verifyToken, ticketController.updateTicketStatus);

module.exports = router;
