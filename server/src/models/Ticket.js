const mongoose = require('mongoose');
const {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES
} = require('../constants/ticketConstants');

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Ticket title is required'],
      trim: true,
      minlength: [3, 'Ticket title must be at least 3 characters'],
      maxlength: [100, 'Ticket title cannot exceed 100 characters']
    },

    description: {
      type: String,
      required: [true, 'Ticket description is required'],
      trim: true,
      minlength: [5, 'Ticket description must be at least 5 characters']
    },

    category: {
      type: String,
      required: [true, 'Ticket category is required'],
      enum: {
        values: TICKET_CATEGORIES,
        message: 'Invalid ticket category'
      }
    },

    priority: {
      type: String,
      enum: {
        values: TICKET_PRIORITIES,
        message: 'Invalid ticket priority'
      },
      default: 'Medium'
    },

    status: {
      type: String,
      enum: {
        values: TICKET_STATUSES,
        message: 'Invalid ticket status'
      },
      default: 'Open'
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v;
        return ret;
      }
    }
  }
);

ticketSchema.index({ createdBy: 1, createdAt: -1 });
ticketSchema.index({ status: 1, priority: 1 });

const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = Ticket;
