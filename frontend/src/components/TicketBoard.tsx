import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, Status } from '../types';
import { TicketCard } from './TicketCard';

interface TicketBoardProps {
  tickets: Ticket[];
  onEditTicket?: (ticket: Ticket) => void;
  onDeleteTicket?: (id: string) => void;
  onUpdateTicket?: (id: string, status: Status) => void;
}

const statuses: Status[] = ['open', 'in_progress', 'resolved', 'closed'];
const statusLabels: Record<Status, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  closed: 'Closed',
};

const statusColors: Record<Status, string> = {
  open: 'from-blue-500/20 to-blue-600/10',
  in_progress: 'from-purple-500/20 to-purple-600/10',
  resolved: 'from-green-500/20 to-green-600/10',
  closed: 'from-gray-500/20 to-gray-600/10',
};

export const TicketBoard: React.FC<TicketBoardProps> = ({
  tickets,
  onEditTicket,
  onDeleteTicket,
  onUpdateTicket,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statuses.map((status) => {
        const columnTickets = tickets.filter((t) => t.status === status);
        return (
          <motion.div key={status} layout className="flex flex-col">
            {/* Column Header */}
            <div className={`bg-gradient-to-r ${statusColors[status]} backdrop-blur-xl border border-white/10 rounded-lg p-4 mb-4`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">
                  {statusLabels[status]}
                </h2>
                <span className="px-2 py-1 bg-white/10 rounded text-xs font-medium text-gray-300">
                  {columnTickets.length}
                </span>
              </div>
            </div>

            {/* Cards Container */}
            <motion.div layout className="flex-1 space-y-3">
              {columnTickets.length === 0 ? (
                <div className="flex items-center justify-center h-32 text-gray-500 text-sm">
                  No tickets
                </div>
              ) : (
                columnTickets.map((ticket, index) => (
                  <motion.div
                    key={ticket._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <TicketCard
                      ticket={ticket}
                      onEdit={onEditTicket}
                      onDelete={onDeleteTicket}
                    />
                  </motion.div>
                ))
              )}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};
