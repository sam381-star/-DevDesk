import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, AlertCircle, Clock, CheckCircle } from 'lucide-react';

import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import { StatusBadge, PriorityBadge } from '../components/TicketBadges';
import { fetchAllTickets, fetchTicketStats } from '../services/ticketService';
import {
  formatDate,
  formatTicketId,
  getErrorMessage
} from '../utils/formatters';

const AdminDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const [ticketsData, statsData] = await Promise.all([
        fetchAllTickets(),
        fetchTicketStats()
      ]);

      setTickets(ticketsData.tickets || []);
      setStats(statsData);
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load admin dashboard.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        const [ticketsData, statsData] = await Promise.all([
          fetchAllTickets(),
          fetchTicketStats()
        ]);

        if (!cancelled) {
          setTickets(ticketsData.tickets || []);
          setStats(statsData);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Unable to load admin dashboard.'));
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

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Monitor and manage all support tickets.</p>
        </div>

        <span className="admin-label">Administrator</span>
      </div>

      {loading ? (
        <p className="loading-text">Loading dashboard...</p>
      ) : error ? (
        <div className="error-state">
          <p className="error-message">{error}</p>
          <button
            type="button"
            className="secondary-button"
            onClick={loadDashboardData}
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <StatsCard
              icon={<Ticket size={22} />}
              variant="blue"
              label="Total Tickets"
              value={stats?.totalTickets ?? 0}
            />
            <StatsCard
              icon={<AlertCircle size={22} />}
              variant="orange"
              label="Open Tickets"
              value={stats?.statusStats?.open ?? 0}
            />
            <StatsCard
              icon={<Clock size={22} />}
              variant="purple"
              label="In Progress"
              value={stats?.statusStats?.inProgress ?? 0}
            />
            <StatsCard
              icon={<CheckCircle size={22} />}
              variant="green"
              label="Resolved"
              value={stats?.statusStats?.resolved ?? 0}
            />
          </div>

          <section className="tickets-section">
            <div className="section-header">
              <div>
                <h2>All Support Tickets</h2>
                <p>Review and manage submitted support requests.</p>
              </div>
            </div>

            {tickets.length === 0 ? (
              <div className="empty-state">
                <Ticket size={40} />
                <h3>No tickets available</h3>
                <p>New support tickets will appear here.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="tickets-table">
                  <thead>
                    <tr>
                      <th>Ticket</th>
                      <th>Created By</th>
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

                        <td>{ticket.createdBy?.name || 'Unknown'}</td>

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
                            Manage
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </Layout>
  );
};

export default AdminDashboard;
