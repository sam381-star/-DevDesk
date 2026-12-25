import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Ticket, Clock, CheckCircle, AlertCircle } from 'lucide-react';

import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import { StatusBadge, PriorityBadge } from '../components/TicketBadges';
import { fetchMyTickets } from '../services/ticketService';
import {
  formatDate,
  formatTicketId,
  getErrorMessage
} from '../utils/formatters';

const UserDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchMyTickets();
      setTickets(data.tickets || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load your tickets.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const data = await fetchMyTickets();
        if (!cancelled) {
          setTickets(data.tickets || []);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Unable to load your tickets.'));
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
  }, []);

  const openCount = tickets.filter((ticket) => ticket.status === 'Open').length;
  const progressCount = tickets.filter(
    (ticket) => ticket.status === 'In Progress'
  ).length;
  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === 'Resolved' || ticket.status === 'Closed'
  ).length;

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>My Dashboard</h1>
          <p>Track and manage your support requests.</p>
        </div>

        <Link to="/tickets/new" className="primary-button create-button">
          <Plus size={18} />
          Create Ticket
        </Link>
      </div>

      <div className="stats-grid">
        <StatsCard
          icon={<Ticket size={22} />}
          variant="blue"
          label="Total Tickets"
          value={tickets.length}
        />
        <StatsCard
          icon={<AlertCircle size={22} />}
          variant="orange"
          label="Open Tickets"
          value={openCount}
        />
        <StatsCard
          icon={<Clock size={22} />}
          variant="purple"
          label="In Progress"
          value={progressCount}
        />
        <StatsCard
          icon={<CheckCircle size={22} />}
          variant="green"
          label="Resolved"
          value={resolvedCount}
        />
      </div>

      <section className="tickets-section">
        <div className="section-header">
          <div>
            <h2>My Support Tickets</h2>
            <p>All support requests submitted by you.</p>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading tickets...</p>
        ) : error ? (
          <div className="error-state">
            <p className="error-message">{error}</p>
            <button
              type="button"
              className="secondary-button"
              onClick={loadTickets}
            >
              Try Again
            </button>
          </div>
        ) : tickets.length === 0 ? (
          <div className="empty-state">
            <Ticket size={40} />
            <h3>No tickets yet</h3>
            <p>Create your first support ticket to get started.</p>
            <Link to="/tickets/new" className="primary-button">
              Create Your First Ticket
            </Link>
          </div>
        ) : (
          <div className="table-container">
            <table className="tickets-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td>
                      <strong>{ticket.title}</strong>
                      <small>{formatTicketId(ticket._id)}</small>
                    </td>

                    <td>{ticket.category}</td>

                    <td>
                      <PriorityBadge priority={ticket.priority} />
                    </td>

                    <td>
                      <StatusBadge status={ticket.status} />
                    </td>

                    <td>{formatDate(ticket.createdAt)}</td>

                    <td>
                      <Link
                        to={`/tickets/${ticket._id}`}
                        className="view-link"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default UserDashboard;
