import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Trash2, Save } from 'lucide-react';

import Layout from '../components/Layout';
import { StatusBadge, PriorityBadge } from '../components/TicketBadges';
import { useAuth } from '../context/AuthContext';
import {
  deleteTicket,
  fetchTicketById,
  updateTicket
} from '../services/ticketService';
import {
  OBJECT_ID_REGEX,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  getHomeRoute
} from '../utils/constants';
import {
  formatDateTime,
  formatTicketId,
  getErrorMessage
} from '../utils/formatters';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const isAdmin = user?.role === 'admin';
  const homeRoute = getHomeRoute(user);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const data = await fetchTicketById(id);
        const fetchedTicket = data.ticket;

        if (!cancelled) {
          setTicket(fetchedTicket);
          setStatus(fetchedTicket.status);
          setPriority(fetchedTicket.priority);
          setAssignedTo(fetchedTicket.assignedTo?._id || '');
          setError('');
          setMessage('');
        }
      } catch (err) {
        if (!cancelled) {
          setTicket(null);
          setError(getErrorMessage(err, 'Unable to load ticket.'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(homeRoute);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const trimmedAssignee = assignedTo.trim();
    if (trimmedAssignee && !OBJECT_ID_REGEX.test(trimmedAssignee)) {
      setError('Assigned user ID must be a valid 24-character ID or left blank.');
      return;
    }

    setSaving(true);

    try {
      const data = await updateTicket(id, {
        status,
        priority,
        assignedTo: trimmedAssignee || null
      });

      const updatedTicket = data.ticket;
      setTicket(updatedTicket);
      setStatus(updatedTicket.status);
      setPriority(updatedTicket.priority);
      setAssignedTo(updatedTicket.assignedTo?._id || '');
      setMessage('Ticket updated successfully.');
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to update ticket.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this ticket? This action cannot be undone.'
    );

    if (!confirmed) return;

    setDeleting(true);
    setError('');
    setMessage('');

    try {
      await deleteTicket(id);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to delete ticket.'));
      setDeleting(false);
    }
  };

  return (
    <Layout>
      <button type="button" className="back-button" onClick={handleBack}>
        <ArrowLeft size={17} />
        Back
      </button>

      {loading ? (
        <p className="loading-text">Loading ticket...</p>
      ) : error && !ticket ? (
        <div className="error-state">
          <div className="error-message">{error}</div>
          <button
            type="button"
            className="secondary-button"
            onClick={() => navigate(homeRoute)}
          >
            Back to Dashboard
          </button>
        </div>
      ) : ticket ? (
        <>
          <div className="page-header">
            <div>
              <p className="ticket-reference">
                Ticket {formatTicketId(ticket._id)}
              </p>
              <h1>{ticket.title}</h1>
              <p>Review the support request details below.</p>
            </div>

            <StatusBadge status={ticket.status} />
          </div>

          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message">{message}</div>}

          <div className="ticket-details-grid">
            <section className="details-card">
              <h2>Ticket Information</h2>

              <div className="detail-item">
                <span>Title</span>
                <strong>{ticket.title}</strong>
              </div>

              <div className="detail-item">
                <span>Description</span>
                <p>{ticket.description}</p>
              </div>

              <div className="detail-item">
                <span>Category</span>
                <strong>{ticket.category}</strong>
              </div>

              <div className="detail-item">
                <span>Priority</span>
                <PriorityBadge priority={ticket.priority} />
              </div>
            </section>

            <section className="details-card">
              <h2>Request Information</h2>

              <div className="detail-item">
                <span>
                  <User size={15} /> Created By
                </span>
                <strong>{ticket.createdBy?.name || 'Unknown'}</strong>
              </div>

              <div className="detail-item">
                <span>
                  <Calendar size={15} /> Created On
                </span>
                <strong>{formatDateTime(ticket.createdAt)}</strong>
              </div>

              <div className="detail-item">
                <span>
                  <Calendar size={15} /> Last Updated
                </span>
                <strong>{formatDateTime(ticket.updatedAt)}</strong>
              </div>

              <div className="detail-item">
                <span>
                  <User size={15} /> Assigned To
                </span>
                <strong>{ticket.assignedTo?.name || 'Not assigned'}</strong>
              </div>
            </section>
          </div>

          {isAdmin && (
            <section className="details-card admin-update-card">
              <h2>Manage Ticket</h2>
              <p>Update the ticket status, priority, or assignment.</p>

              <form onSubmit={handleUpdate}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="manage-status">Status</label>
                    <select
                      id="manage-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      {TICKET_STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="manage-priority">Priority</label>
                    <select
                      id="manage-priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                    >
                      {TICKET_PRIORITIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="manage-assignee">Assign To (User ID)</label>
                  <input
                    id="manage-assignee"
                    type="text"
                    placeholder="Enter a valid user ID, or leave blank"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="primary-button"
                    disabled={saving || deleting}
                  >
                    <Save size={17} />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={handleDelete}
                    disabled={saving || deleting}
                  >
                    <Trash2 size={17} />
                    {deleting ? 'Deleting...' : 'Delete Ticket'}
                  </button>
                </div>
              </form>
            </section>
          )}
        </>
      ) : null}
    </Layout>
  );
};

export default TicketDetails;
