import { z } from 'zod';

export const CreateTicketSchema = z.object({
  subject: z.string().min(3).max(200),
  description: z.string().min(10),
  customerEmail: z.string().email(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional().default('low'),
});

export const UpdateTicketSchema = z.object({
  subject: z.string().min(3).max(200).optional(),
  description: z.string().min(10).optional(),
  customerEmail: z.string().email().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
});

export const FilterTicketsSchema = z.object({
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  breached: z.boolean().optional(),
});

export type CreateTicketInput = z.infer<typeof CreateTicketSchema>;
export type UpdateTicketInput = z.infer<typeof UpdateTicketSchema>;
export type FilterTicketsInput = z.infer<typeof FilterTicketsSchema>;
