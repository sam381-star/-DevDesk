import { getBadgeClass } from '../utils/formatters';

export const StatusBadge = ({ status }) => {
  const label = status || 'Open';
  return (
    <span className={`status-badge ${getBadgeClass(label)}`}>{label}</span>
  );
};

export const PriorityBadge = ({ priority }) => {
  const label = priority || 'Medium';
  return (
    <span className={`priority-badge ${getBadgeClass(label)}`}>{label}</span>
  );
};
