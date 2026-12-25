const Ticket = require('../models/Ticket');
const User = require('../models/User');
const AppError = require('../utils/AppError');

const buildFilters = (query) => {
  const filters = {};

  if (query.status) {
    filters.status = query.status;
  }

  if (query.priority) {
    filters.priority = query.priority;
  }

  if (query.category) {
    filters.category = query.category;
  }

  if (query.search) {
    const escapedSearch = query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filters.$or = [
      { title: { $regex: escapedSearch, $options: 'i' } },
      { description: { $regex: escapedSearch, $options: 'i' } }
    ];
  }

  return filters;
};

const populateTicket = (query) =>
  query
    .populate('createdBy', 'name email')
    .populate('assignedTo', 'name email');

const createTicket = async (req, res, next) => {
  try {
    const { title, description, category, priority } = req.body;

    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      category,
      priority: priority || 'Medium',
      createdBy: req.user._id
    });

    const populatedTicket = await populateTicket(Ticket.findById(ticket._id));

    return res.status(201).json({
      success: true,
      message: 'Ticket created successfully.',
      ticket: populatedTicket
    });
  } catch (error) {
    return next(error);
  }
};

const getMyTickets = async (req, res, next) => {
  try {
    const filters = buildFilters(req.query);
    filters.createdBy = req.user._id;

    const tickets = await populateTicket(
      Ticket.find(filters).sort({ createdAt: -1 })
    );

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets
    });
  } catch (error) {
    return next(error);
  }
};

const getAllTickets = async (req, res, next) => {
  try {
    const filters = buildFilters(req.query);

    const tickets = await populateTicket(
      Ticket.find(filters).sort({ createdAt: -1 })
    );

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets
    });
  } catch (error) {
    return next(error);
  }
};

const getTicketById = async (req, res, next) => {
  try {
    const ticket = await populateTicket(Ticket.findById(req.params.id));

    if (!ticket) {
      return next(new AppError('Ticket not found.', 404));
    }

    const userId = req.user._id.toString();
    const isOwner = ticket.createdBy?._id?.toString() === userId;
    const isAssignee = ticket.assignedTo?._id?.toString() === userId;

    if (req.user.role !== 'admin' && !isOwner && !isAssignee) {
      return next(new AppError('You are not allowed to view this ticket.', 403));
    }

    return res.status(200).json({
      success: true,
      ticket
    });
  } catch (error) {
    return next(error);
  }
};

const updateTicket = async (req, res, next) => {
  try {
    const { status, priority, assignedTo } = req.body;
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return next(new AppError('Ticket not found.', 404));
    }

    if (status !== undefined) {
      ticket.status = status;
    }

    if (priority !== undefined) {
      ticket.priority = priority;
    }

    if (assignedTo !== undefined) {
      if (assignedTo) {
        const assigneeExists = await User.exists({ _id: assignedTo });

        if (!assigneeExists) {
          return next(new AppError('Assigned user not found.', 404));
        }

        ticket.assignedTo = assignedTo;
      } else {
        ticket.assignedTo = null;
      }
    }

    await ticket.save();

    const updatedTicket = await populateTicket(Ticket.findById(ticket._id));

    return res.status(200).json({
      success: true,
      message: 'Ticket updated successfully.',
      ticket: updatedTicket
    });
  } catch (error) {
    return next(error);
  }
};

const deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return next(new AppError('Ticket not found.', 404));
    }

    await ticket.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Ticket deleted successfully.'
    });
  } catch (error) {
    return next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalTickets,
      openTickets,
      inProgressTickets,
      resolvedTickets,
      closedTickets,
      priorityStats
    ] = await Promise.all([
      Ticket.countDocuments(),
      Ticket.countDocuments({ status: 'Open' }),
      Ticket.countDocuments({ status: 'In Progress' }),
      Ticket.countDocuments({ status: 'Resolved' }),
      Ticket.countDocuments({ status: 'Closed' }),
      Ticket.aggregate([
        {
          $group: {
            _id: '$priority',
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    return res.status(200).json({
      success: true,
      totalTickets,
      statusStats: {
        open: openTickets,
        inProgress: inProgressTickets,
        resolved: resolvedTickets,
        closed: closedTickets
      },
      priorityStats
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTicket,
  getMyTickets,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  getDashboardStats
};
