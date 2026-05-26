import serverless from 'serverless-http';
import { app } from './src/server.js';
import { connectDB } from './src/config/database.js';

await connectDB();

export default serverless(app);
