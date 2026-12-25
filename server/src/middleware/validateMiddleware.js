const { body, param, query, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');
const {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES
} = require('../constants/ticketConstants');

const handleValidationErrors = (req, res, next) => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg
  }));

  return next(new AppError(errors[0].message, 400, errors));
};

const validateRegister = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters.'),
  handleValidationErrors
];

const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.'),
  handleValidationErrors
];

const validateCreateTicket = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Ticket title is required.')
    .isLength({ min: 3, max: 100 })
    .withMessage('Ticket title must be between 3 and 100 characters.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Ticket description is required.')
    .isLength({ min: 5 })
    .withMessage('Ticket description must be at least 5 characters.'),
  body('category')
    .notEmpty()
    .withMessage('Ticket category is required.')
    .isIn(TICKET_CATEGORIES)
    .withMessage('Invalid ticket category.'),
  body('priority')
    .optional()
    .isIn(TICKET_PRIORITIES)
    .withMessage('Invalid ticket priority.'),
  handleValidationErrors
];

const validateUpdateTicket = [
  param('id').isMongoId().withMessage('Invalid ticket ID.'),
  body('status')
    .optional()
    .isIn(TICKET_STATUSES)
    .withMessage('Invalid ticket status.'),
  body('priority')
    .optional()
    .isIn(TICKET_PRIORITIES)
    .withMessage('Invalid ticket priority.'),
  body('assignedTo')
    .optional({ values: 'null' })
    .custom((value) => value === '' || /^[0-9a-fA-F]{24}$/.test(value))
    .withMessage('Assigned user ID must be a valid ID or left blank.'),
  handleValidationErrors
];

const validateTicketId = [
  param('id').isMongoId().withMessage('Invalid ticket ID.'),
  handleValidationErrors
];

const validateTicketFilters = [
  query('status')
    .optional({ checkFalsy: true })
    .isIn(TICKET_STATUSES)
    .withMessage('Invalid status filter.'),
  query('priority')
    .optional({ checkFalsy: true })
    .isIn(TICKET_PRIORITIES)
    .withMessage('Invalid priority filter.'),
  query('category')
    .optional({ checkFalsy: true })
    .isIn(TICKET_CATEGORIES)
    .withMessage('Invalid category filter.'),
  query('search').optional().isString().trim(),
  handleValidationErrors
];

module.exports = {
  validateRegister,
  validateLogin,
  validateCreateTicket,
  validateUpdateTicket,
  validateTicketId,
  validateTicketFilters
};
