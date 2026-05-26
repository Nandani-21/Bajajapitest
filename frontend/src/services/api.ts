import axios, { AxiosInstance } from 'axios';
import { Ticket, CreateTicketRequest, UpdateTicketRequest, TicketStats, ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ticketApi = {
  async createTicket(data: CreateTicketRequest): Promise<Ticket> {
    const response = await api.post<ApiResponse<Ticket>>('/tickets', data);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to create ticket');
    }
    return response.data.data;
  },

  async getTickets(filters?: {
    status?: string;
    priority?: string;
    breached?: boolean;
  }): Promise<Ticket[]> {
    const response = await api.get<ApiResponse<Ticket[]>>('/tickets', { params: filters });
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch tickets');
    }
    return response.data.data;
  },

  async getTicket(id: string): Promise<Ticket> {
    const response = await api.get<ApiResponse<Ticket>>(`/tickets/${id}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch ticket');
    }
    return response.data.data;
  },

  async updateTicket(id: string, data: UpdateTicketRequest): Promise<Ticket> {
    const response = await api.patch<ApiResponse<Ticket>>(`/tickets/${id}`, data);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to update ticket');
    }
    return response.data.data;
  },

  async deleteTicket(id: string): Promise<void> {
    const response = await api.delete<ApiResponse<null>>(`/tickets/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete ticket');
    }
  },

  async getStats(): Promise<TicketStats> {
    const response = await api.get<ApiResponse<TicketStats>>('/tickets/stats');
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch stats');
    }
    return response.data.data;
  },
};
