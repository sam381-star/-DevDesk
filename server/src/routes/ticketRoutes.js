const express = require('express');
const {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  getDashboardStats
} = require('../controllers/ticketController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  validateCreateTicket,
  validateUpdateTicket,
  validateTicketId,
  validateTicketFilters
} = require('../middleware/validateMiddleware');

const router = express.Router();

// User routes
router.post('/', protect, validateCreateTicket, createTicket);
router.get('/my', protect, validateTicketFilters, getMyTickets);

// Admin dashboard statistics (must stay before /:id)
router.get('/stats', protect, adminOnly, getDashboardStats);

// Admin routes
router.get('/', protect, adminOnly, validateTicketFilters, getAllTickets);
router.put('/:id', protect, adminOnly, validateUpdateTicket, updateTicket);
router.delete('/:id', protect, adminOnly, validateTicketId, deleteTicket);

// Shared ticket detail route
router.get('/:id', protect, validateTicketId, getTicketById);

module.exports = router;
