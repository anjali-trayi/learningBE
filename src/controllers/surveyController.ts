import { FastifyReply, FastifyRequest } from 'fastify';
import { pool } from '../config/pool';
import { surveyService } from '../services/surveyService';
import { CreateSurveyDto } from '../types';

export const surveyController = {
  // Check Fastify + MySQL pool health
  async health(_request: FastifyRequest, reply: FastifyReply) {
    try {
      await pool.query('SELECT 1');
      return reply.send({ status: 'ok', framework: 'fastify', database: 'mysql' });
    } catch (err) {
      return reply.code(500).send({ status: 'error', error: (err as Error).message });
    }
  },

  // GET /api/dashboard
  async getDashboard(_request: FastifyRequest, reply: FastifyReply) {
    try {
      const stats = await surveyService.getDashboard();
      return reply.send(stats);
    } catch (err) {
      return reply.code(500).send({ error: (err as Error).message });
    }
  },

  // GET /api/surveys
  async getSurveys(_request: FastifyRequest, reply: FastifyReply) {
    try {
      const surveys = await surveyService.getSurveys();
      return reply.send(surveys);
    } catch (err) {
      return reply.code(500).send({ error: (err as Error).message });
    }
  },

  // POST /api/surveys
  async createSurvey(
    request: FastifyRequest<{ Body: Partial<CreateSurveyDto> }>,
    reply: FastifyReply
  ) {
    try {
      const { title, clientName, method, targetResponses, incidenceRate, closeDate } =
        request.body || {};

      if (!title || !clientName || !method || !targetResponses || !closeDate) {
        return reply.code(400).send({ error: 'All required fields must be filled.' });
      }

      const created = await surveyService.createSurvey({
        title,
        clientName,
        method,
        targetResponses,
        incidenceRate: incidenceRate ?? 60,
        closeDate,
      });

      return reply.code(201).send(created);
    } catch (err) {
      return reply.code(500).send({ error: (err as Error).message });
    }
  },

  // GET /api/quotas
  async getQuotas(_request: FastifyRequest, reply: FastifyReply) {
    try {
      const quotas = await surveyService.getQuotas();
      return reply.send(quotas);
    } catch (err) {
      return reply.code(500).send({ error: (err as Error).message });
    }
  },
};
