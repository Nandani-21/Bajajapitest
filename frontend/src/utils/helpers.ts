import { Ticket, Priority } from '../types';

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'urgent':
      return 'text-red-500 bg-red-500/10';
    case 'high':
      return 'text-orange-500 bg-orange-500/10';
    case 'medium':
      return 'text-yellow-500 bg-yellow-500/10';
    case 'low':
      return 'text-blue-500 bg-blue-500/10';
    default:
      return 'text-gray-500 bg-gray-500/10';
  }
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'open':
      return 'text-blue-500 bg-blue-500/10';
    case 'in_progress':
      return 'text-purple-500 bg-purple-500/10';
    case 'resolved':
      return 'text-green-500 bg-green-500/10';
    case 'closed':
      return 'text-gray-500 bg-gray-500/10';
    default:
      return 'text-gray-500 bg-gray-500/10';
  }
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getAgeDisplay = (ageMinutes?: number): string => {
  if (!ageMinutes) return '0m';
  if (ageMinutes < 60) return `${ageMinutes}m`;
  const hours = Math.floor(ageMinutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
};

export const getSLAStatus = (ticket: Ticket): { status: string; percentage: number } => {
  const slaTargets: Record<Priority, number> = {
    urgent: 60,
    high: 240,
    medium: 1440,
    low: 4320,
  };

  const target = slaTargets[ticket.priority];
  const age = ticket.ageMinutes || 0;
  const percentage = Math.min((age / target) * 100, 100);

  return {
    status: ticket.slaBreached ? 'breached' : age / target > 0.8 ? 'warning' : 'ok',
    percentage,
  };
};

export const getStatColor = (
  status: 'breached' | 'warning' | 'ok'
): string => {
  switch (status) {
    case 'breached':
      return '#ef4444';
    case 'warning':
      return '#f59e0b';
    case 'ok':
      return '#10b981';
  }
};
