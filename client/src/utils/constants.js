export const TICKET_CATEGORIES = [
  'Hardware',
  'Software',
  'Network',
  'Account Access',
  'Other'
];

export const TICKET_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const TICKET_STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed'];

export const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

export const getHomeRoute = (user) => {
  if (!user) return '/login';
  return user.role === 'admin' ? '/admin' : '/dashboard';
};
