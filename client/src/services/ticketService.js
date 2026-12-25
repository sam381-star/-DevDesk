import API from './api';

export const fetchMyTickets = async (params = {}) => {
  const { data } = await API.get('/tickets/my', { params });
  return data;
};

export const fetchAllTickets = async (params = {}) => {
  const { data } = await API.get('/tickets', { params });
  return data;
};

export const fetchTicketStats = async () => {
  const { data } = await API.get('/tickets/stats');
  return data;
};

export const fetchTicketById = async (id) => {
  const { data } = await API.get(`/tickets/${id}`);
  return data;
};

export const createTicket = async (payload) => {
  const { data } = await API.post('/tickets', payload);
  return data;
};

export const updateTicket = async (id, payload) => {
  const { data } = await API.put(`/tickets/${id}`, payload);
  return data;
};

export const deleteTicket = async (id) => {
  const { data } = await API.delete(`/tickets/${id}`);
  return data;
};
