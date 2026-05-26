import { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  Over,
  rectIntersection,
  closestCenter,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Ticket, Status } from '../types';

interface UseDragAndDropProps {
  tickets: Ticket[];
  onUpdateTicket: (id: string, status: Status) => void;
}

export const useDragAndDrop = ({ tickets, onUpdateTicket }: UseDragAndDropProps) => {
  const [active, setActive] = useState<Ticket | null>(null);

  const handleDragStart = useCallback(
    (event: any) => {
      const { active } = event;
      const ticket = tickets.find((t) => t._id === active.id);
      setActive(ticket || null);
    },
    [tickets]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over) {
        setActive(null);
        return;
      }

      const ticket = tickets.find((t) => t._id === active.id);
      if (!ticket) {
        setActive(null);
        return;
      }

      const newStatus = over.id as Status;

      // Validate transition
      const validTransitions: Record<Status, Status[]> = {
        open: ['in_progress'],
        in_progress: ['resolved', 'open'],
        resolved: ['in_progress', 'closed'],
        closed: ['resolved'],
      };

      if (validTransitions[ticket.status]?.includes(newStatus)) {
        onUpdateTicket(ticket._id, newStatus);
      }

      setActive(null);
    },
    [tickets, onUpdateTicket]
  );

  const handleDragCancel = useCallback(() => {
    setActive(null);
  }, []);

  return {
    active,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
  };
};
