import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft } from 'lucide-react';

import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { createTicket } from '../services/ticketService';
import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  getHomeRoute
} from '../utils/constants';
import { getErrorMessage } from '../utils/formatters';

const CreateTicket = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(TICKET_CATEGORIES[0]);
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();
  const homeRoute = getHomeRoute(user);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(homeRoute);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (trimmedTitle.length < 3) {
      setError('Ticket title must be at least 3 characters.');
      return;
    }

    if (trimmedDescription.length < 5) {
      setError('Description must be at least 5 characters.');
      return;
    }

    setSubmitting(true);

    try {
      await createTicket({
        title: trimmedTitle,
        description: trimmedDescription,
        category,
        priority
      });

      navigate(homeRoute, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to create ticket.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1>Create Support Ticket</h1>
          <p>Describe your issue and our team will assist you.</p>
        </div>
      </div>

      <section className="form-section">
        <button type="button" className="back-button" onClick={handleBack}>
          <ArrowLeft size={17} />
          Back
        </button>

        <form className="ticket-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="ticket-title">Ticket Title</label>
            <input
              id="ticket-title"
              type="text"
              placeholder="Briefly describe your issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              minLength={3}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ticket-description">Description</label>
            <textarea
              id="ticket-description"
              placeholder="Explain your issue in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              minLength={5}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ticket-category">Category</label>
              <select
                id="ticket-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {TICKET_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="ticket-priority">Priority</label>
              <select
                id="ticket-priority"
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

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate(homeRoute)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              <Send size={17} />
              {submitting ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </div>
        </form>
      </section>
    </Layout>
  );
};

export default CreateTicket;
