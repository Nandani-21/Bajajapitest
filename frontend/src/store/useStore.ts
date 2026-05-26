import { create } from 'zustand';
import { Ticket, Status } from '../types';

interface FilterState {
  status: Status | null;
  priority: string | null;
  breachedOnly: boolean;
  setStatusFilter: (status: Status | null) => void;
  setPriorityFilter: (priority: string | null) => void;
  setBreachedFilter: (breached: boolean) => void;
  clearFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  status: null,
  priority: null,
  breachedOnly: false,
  setStatusFilter: (status) => set({ status }),
  setPriorityFilter: (priority) => set({ priority }),
  setBreachedFilter: (breached) => set({ breachedOnly: breached }),
  clearFilters: () => set({ status: null, priority: null, breachedOnly: false }),
}));

interface TicketStoreState {
  tickets: Ticket[];
  setTickets: (tickets: Ticket[]) => void;
  addTicket: (ticket: Ticket) => void;
  updateTicket: (id: string, ticket: Ticket) => void;
  removeTicket: (id: string) => void;
}

export const useTicketStore = create<TicketStoreState>((set) => ({
  tickets: [],
  setTickets: (tickets) => set({ tickets }),
  addTicket: (ticket) => set((state) => ({ tickets: [ticket, ...state.tickets] })),
  updateTicket: (id, ticket) =>
    set((state) => ({
      tickets: state.tickets.map((t) => (t._id === id ? ticket : t)),
    })),
  removeTicket: (id) =>
    set((state) => ({
      tickets: state.tickets.filter((t) => t._id !== id),
    })),
}));
