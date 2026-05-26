import { useDraggable } from '@dnd-kit/core';
import React from 'react';
import { Ticket } from '../types';
import { TicketCard } from './TicketCard';

interface DraggableTicketProps {
  ticket: Ticket;
  onEdit?: (ticket: Ticket) => void;
  onDelete?: (id: string) => void;
}

export const DraggableTicket: React.FC<DraggableTicketProps> = ({
  ticket,
  onEdit,
  onDelete,
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: ticket._id,
    data: {
      type: 'ticket',
      ticket,
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="cursor-move"
    >
      <TicketCard
        ticket={ticket}
        onEdit={onEdit}
        onDelete={onDelete}
        isDragging={isDragging}
      />
    </div>
  );
};
