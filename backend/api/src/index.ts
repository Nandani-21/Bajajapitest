import { startServer } from './server';

const PORT = Number(process.env.PORT) || 5000;

startServer(PORT).catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
