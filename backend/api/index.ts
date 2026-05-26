import serverless from 'serverless-http';
import { app } from '../src/server';
import { connectDB } from '../src/config/database';

await connectDB();

export default serverless(app);
