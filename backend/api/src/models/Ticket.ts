import mongoose from 'mongoose';

export interface ITicket extends mongoose.Document {
  subject: string;
  description: string;
  customerEmail: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: Date;
  resolvedAt?: Date;
  ageMinutes?: number;
  slaBreached?: boolean;
}

const ticketSchema = new mongoose.Schema<ITicket>(
  {
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      minlength: [3, 'Subject must be at least 3 characters'],
      maxlength: [200, 'Subject must not exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
    },
    customerEmail: {
      type: String,
      required: [true, 'Customer email is required'],
      lowercase: true,
      trim: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email address'],
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'low',
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'closed'],
      default: 'open',
      required: true,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for age in minutes
ticketSchema.virtual('ageMinutes').get(function (this: ITicket) {
  const referenceTime = this.resolvedAt || new Date();
  const creationTime = this.createdAt;
  const ageMs = referenceTime.getTime() - creationTime.getTime();
  return Math.floor(ageMs / (1000 * 60));
});

// Virtual for SLA breached status
ticketSchema.virtual('slaBreached').get(function (this: ITicket) {
  const slaTargets: Record<string, number> = {
    urgent: 60,
    high: 240,
    medium: 1440,
    low: 4320,
  };

  const targetMinutes = slaTargets[this.priority];
  const ageMinutes = this.ageMinutes || 0;
  return ageMinutes > targetMinutes;
});

// Ensure virtuals are included in JSON output
ticketSchema.set('toJSON', { virtuals: true });
ticketSchema.set('toObject', { virtuals: true });

export const Ticket = mongoose.model<ITicket>('Ticket', ticketSchema);
