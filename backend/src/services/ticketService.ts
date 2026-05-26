import { Ticket } from '../models/Ticket.js';
import { CreateTicketInput, UpdateTicketInput } from '../validators/ticket.js';
import { isValidTransition, calculateSLAStatus } from '../utils/sla.js';

export async function createTicket(data: CreateTicketInput) {
  const ticket = new Ticket(data);
  return ticket.save();
}

export async function getAllTickets(filters?: {
  status?: string;
  priority?: string;
  breached?: boolean;
}) {
  let query = Ticket.find();

  if (filters?.status) {
    query = query.where('status').equals(filters.status);
  }

  if (filters?.priority) {
    query = query.where('priority').equals(filters.priority);
  }

  const tickets = await query.sort({ createdAt: -1 }).lean();

  // Add calculated fields
  return tickets.map((ticket: any) => {
    const slaStatus = calculateSLAStatus(
      ticket.createdAt,
      ticket.priority,
      ticket.resolvedAt
    );

    if (filters?.breached && !slaStatus.slaBreached) {
      return null;
    }

    return {
      ...ticket,
      ageMinutes: slaStatus.ageMinutes,
      slaBreached: slaStatus.slaBreached,
    };
  }).filter(Boolean);
}

export async function getTicketById(id: string): Promise<any> {
  const ticket = await Ticket.findById(id).lean();
  if (!ticket) {
    throw new Error('Ticket not found');
  }

  const slaStatus = calculateSLAStatus(
    ticket.createdAt,
    ticket.priority,
    ticket.resolvedAt
  );

  return {
    ...ticket,
    ageMinutes: slaStatus.ageMinutes,
    slaBreached: slaStatus.slaBreached,
  };
}

export async function updateTicket(id: string, data: UpdateTicketInput) {
  const ticket = await Ticket.findById(id);
  if (!ticket) {
    throw new Error('Ticket not found');
  }

  // Validate status transition
  if (data.status && data.status !== ticket.status) {
    if (!isValidTransition(ticket.status, data.status)) {
      throw new Error(
        `Invalid transition from ${ticket.status} to ${data.status}`
      );
    }

    // Handle resolved status
    if (data.status === 'resolved' && !ticket.resolvedAt) {
      ticket.resolvedAt = new Date();
    }

    // Clear resolvedAt when moving back from resolved
    if (data.status !== 'resolved' && ticket.resolvedAt && ticket.status === 'resolved') {
      ticket.resolvedAt = undefined;
    }
  }

  Object.assign(ticket, data);
  return ticket.save();
}

export async function deleteTicket(id: string) {
  const result = await Ticket.findByIdAndDelete(id);
  if (!result) {
    throw new Error('Ticket not found');
  }
  return result;
}

export async function getTicketStats() {
  const stats = await Ticket.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const totalTickets = stats.reduce<number>((sum, stat) => sum + stat.count, 0);
  const breachedTickets = await Ticket.countDocuments({
    $expr: {
      $gt: [
        {
          $subtract: [
            { $ifNull: ['$resolvedAt', new Date()] },
            '$createdAt',
          ],
        },
        {
          $multiply: [
            {
              $cond: [
                { $eq: ['$priority', 'urgent'] },
                3600000,
                {
                  $cond: [
                    { $eq: ['$priority', 'high'] },
                    14400000,
                    {
                      $cond: [
                        { $eq: ['$priority', 'medium'] },
                        86400000,
                        259200000,
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  });

  return {
    total: totalTickets,
    byStatus: Object.fromEntries(
      stats.map((s: { _id: string; count: number }) => [s._id, s.count])
    ),
    breached: breachedTickets,
  };
}
