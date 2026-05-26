import { startServer } from './server.js';

const PORT = Number(process.env.PORT) || 5000;

startServer(PORT).catch((error: unknown) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
