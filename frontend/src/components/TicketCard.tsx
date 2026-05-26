import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, GripHorizontal } from 'lucide-react';
import { Ticket } from '../types';
import { getPriorityColor, getAgeDisplay, getSLAStatus, getStatColor, formatDate } from '../utils/helpers';

interface TicketCardProps {
  ticket: Ticket;
  onEdit?: (ticket: Ticket) => void;
  onDelete?: (id: string) => void;
  isDragging?: boolean;
}

export const TicketCard: React.FC<TicketCardProps> = ({
  ticket,
  onEdit,
  onDelete,
  isDragging = false,
}) => {
  const slaStatus = getSLAStatus(ticket);
  const statColor = getStatColor(slaStatus.status as any);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className={`group relative bg-gradient-to-br from-surface/40 to-surface/20 backdrop-blur-xl border border-white/5 rounded-lg p-4 hover:border-white/10 transition-all cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      {/* Grip handle */}
      <div className="absolute left-2 top-2 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripHorizontal className="w-4 h-4" />
      </div>

      {/* Header with priority */}
      <div className="flex items-start justify-between mb-3 pl-6">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-white truncate">{ticket.subject}</h3>
          <p className="text-xs text-gray-400 truncate mt-1">{ticket.customerEmail}</p>
        </div>
        <span className={`${getPriorityColor(ticket.priority)} px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-2`}>
          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
        </span>
      </div>

      {/* SLA Indicator */}
      <div className="mb-3 px-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-gray-400">SLA</span>
          <span className="text-xs font-medium" style={{ color: statColor }}>
            {getAgeDisplay(ticket.ageMinutes)}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(slaStatus.percentage, 100)}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-full rounded-full transition-colors"
            style={{
              backgroundColor: statColor,
              boxShadow: `0 0 8px ${statColor}80`,
            }}
          />
        </div>
      </div>

      {/* Description preview */}
      <p className="text-xs text-gray-400 line-clamp-2 mb-3">{ticket.description}</p>

      {/* Footer with meta and actions */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-xs text-gray-500">{formatDate(ticket.createdAt)}</span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button
              onClick={() => onEdit(ticket)}
              className="p-1.5 hover:bg-white/5 rounded transition-colors"
              title="Edit"
            >
              <Edit2 className="w-3.5 h-3.5 text-blue-400" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(ticket._id)}
              className="p-1.5 hover:bg-white/5 rounded transition-colors"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-400" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
