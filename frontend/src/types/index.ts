export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface Ticket {
  _id: string;
  subject: string;
  description: string;
  customerEmail: string;
  priority: Priority;
  status: Status;
  createdAt: string;
  resolvedAt?: string | null;
  ageMinutes?: number;
  slaBreached?: boolean;
}

export interface CreateTicketRequest {
  subject: string;
  description: string;
  customerEmail: string;
  priority?: Priority;
}

export interface UpdateTicketRequest {
  subject?: string;
  description?: string;
  customerEmail?: string;
  priority?: Priority;
  status?: Status;
}

export interface TicketStats {
  total: number;
  byStatus: Record<Status, number>;
  breached: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
