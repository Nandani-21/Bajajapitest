import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Loader } from 'lucide-react';
import { ticketApi } from '../services/api';
import { useFilterStore, useTicketStore } from '../store/useStore';
import { TicketBoard } from '../components/TicketBoard';
import { CreateTicketModal } from '../components/CreateTicketModal';
import { StatsBar } from '../components/StatsBar';
import { Filters } from '../components/Filters';
import { CreateTicketRequest, Status } from '../types';

export const Dashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  // Store
  const { tickets, setTickets, addTicket, updateTicket: updateTicketInStore, removeTicket } =
    useTicketStore();
  const { status, priority, breachedOnly, setStatusFilter, setPriorityFilter, setBreachedFilter, clearFilters } =
    useFilterStore();

  // Queries
  const {
    data: ticketsData,
    isLoading: isLoadingTickets,
    refetch: refetchTickets,
  } = useQuery({
    queryKey: ['tickets', { status, priority, breached: breachedOnly }],
    queryFn: () =>
      ticketApi.getTickets({
        status: status || undefined,
        priority: priority || undefined,
        breached: breachedOnly || undefined,
      }),
  });

  const { data: stats, isLoading: isLoadingStats } = useQuery({
    queryKey: ['tickets-stats'],
    queryFn: () => ticketApi.getStats(),
    refetchInterval: 5000,
  });

  // Mutations
  const createTicketMutation = useMutation({
    mutationFn: (data: CreateTicketRequest) => ticketApi.createTicket(data),
    onSuccess: (newTicket) => {
      addTicket(newTicket);
      queryClient.invalidateQueries({ queryKey: ['tickets-stats'] });
    },
  });

  const updateTicketMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { status: Status } }) =>
      ticketApi.updateTicket(id, data),
    onSuccess: (updatedTicket) => {
      updateTicketInStore(updatedTicket._id, updatedTicket);
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-stats'] });
    },
  });

  const deleteTicketMutation = useMutation({
    mutationFn: (id: string) => ticketApi.deleteTicket(id),
    onSuccess: (_, id) => {
      removeTicket(id);
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tickets-stats'] });
    },
  });

  // Sync tickets data
  useEffect(() => {
    if (ticketsData) {
      setTickets(ticketsData);
    }
  }, [ticketsData, setTickets]);

  const handleCreateTicket = async (data: CreateTicketRequest) => {
    await createTicketMutation.mutateAsync(data);
  };

  const handleUpdateTicket = (id: string, newStatus: Status) => {
    updateTicketMutation.mutate({ id, data: { status: newStatus } });
  };

  const handleDeleteTicket = (id: string) => {
    if (confirm('Are you sure you want to delete this ticket?')) {
      deleteTicketMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-darker via-dark to-darker text-white">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-xl bg-dark/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
                DeskFlow
              </h1>
              <p className="text-sm text-gray-400 mt-1">Support Ticket Triage Board</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-lg font-medium transition-all shadow-lg hover:shadow-blue-500/20"
            >
              <Plus className="w-5 h-5" />
              New Ticket
            </motion.button>
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8"
        >
          {/* Stats */}
          <StatsBar stats={stats} isLoading={isLoadingStats} />

          {/* Filters */}
          <Filters
            status={status}
            priority={priority}
            breachedOnly={breachedOnly}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
            onBreachedChange={setBreachedFilter}
            onClear={clearFilters}
          />

          {/* Board */}
          {isLoadingTickets ? (
            <div className="flex items-center justify-center h-96">
              <div className="flex flex-col items-center gap-3">
                <Loader className="w-8 h-8 text-blue-400 animate-spin" />
                <p className="text-gray-400">Loading tickets...</p>
              </div>
            </div>
          ) : (
            <TicketBoard
              tickets={tickets}
              onEditTicket={() => {}}
              onDeleteTicket={handleDeleteTicket}
              onUpdateTicket={handleUpdateTicket}
            />
          )}
        </motion.main>

        {/* Modal */}
        <CreateTicketModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateTicket}
          isLoading={createTicketMutation.isPending}
        />
      </div>
    </div>
  );
};
