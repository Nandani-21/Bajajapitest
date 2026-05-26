import { Request, Response } from 'express';
import { asyncHandler } from '../middleware/error.js';
import {
  CreateTicketSchema,
  UpdateTicketSchema,
  FilterTicketsSchema,
 } from '../validators/ticket.js';
import * as ticketService from '../services/ticketService.js';

export const createTicket = asyncHandler(async (req: Request, res: Response) => {
  const validated = CreateTicketSchema.parse(req.body);
  const ticket = await ticketService.createTicket(validated);
  res.status(201).json({ success: true, data: ticket });
});

export const getTickets = asyncHandler(async (req: Request, res: Response) => {
  const filters = FilterTicketsSchema.parse(req.query);
  const tickets = await ticketService.getAllTickets(filters);
  res.json({ success: true, data: tickets });
});

export const getTicket = asyncHandler(async (req: Request, res: Response) => {
  const ticket = await ticketService.getTicketById(req.params.id);
  res.json({ success: true, data: ticket });
});

export const updateTicket = asyncHandler(async (req: Request, res: Response) => {
  const validated = UpdateTicketSchema.parse(req.body);
  const ticket = await ticketService.updateTicket(req.params.id, validated);
  res.json({ success: true, data: ticket });
});

export const deleteTicket = asyncHandler(async (req: Request, res: Response) => {
  await ticketService.deleteTicket(req.params.id);
  res.json({ success: true, message: 'Ticket deleted' });
});

export const getStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await ticketService.getTicketStats();
  res.json({ success: true, data: stats });
});
