import cors from '@fastify/cors';
import dotenv from 'dotenv';
import Fastify from 'fastify';
import { pool } from './config/pool';
import { surveyRoutes } from './routes/surveyRoutes';

dotenv.config();

const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

const app = Fastify({ logger: true });

async function startServer() {
  try {
    await app.register(cors, { origin: CORS_ORIGIN });
    await app.register(surveyRoutes, { prefix: '/api' });

    // Test MySQL pool before starting server
    await pool.query('SELECT 1');
    console.log('[DB] MySQL Pool connected');

    await app.listen({ port: PORT, host: '0.0.0.0' });
    console.log(`[Server] Fastify running on http://localhost:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

startServer();
