import express, { Express } from 'express';
import * as ticketController from '../controllers/ticketController.js';

export function setupTicketRoutes(app: Express) {
  const router = express.Router();

  router.post('/', ticketController.createTicket);
  router.get('/', ticketController.getTickets);
  router.get('/stats', ticketController.getStats);
  router.get('/:id', ticketController.getTicket);
  router.patch('/:id', ticketController.updateTicket);
  router.delete('/:id', ticketController.deleteTicket);

  app.use('/tickets', router);
}
