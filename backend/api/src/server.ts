import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

if (process.env.NODE_ENV !== 'production') {
  dotenv.config({ path: '.env' });
}
import { connectDB } from './config/database.js';
import { errorHandler } from './middleware/error.js';
import { setupTicketRoutes } from './routes/tickets.js';

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  }),
);
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

setupTicketRoutes(app);

app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.use(errorHandler);

// Start server for local development
export async function startServer(port: number) {
  await connectDB();
  app.listen(port, () => {
    console.log(`✓ Server running on port ${port}`);
  });
}

export { app };
