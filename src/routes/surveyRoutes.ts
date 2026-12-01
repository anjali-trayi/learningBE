import { FastifyInstance } from 'fastify';
import { surveyController } from '../controllers/surveyController';

export async function surveyRoutes(fastify: FastifyInstance) {
  fastify.get('/health', surveyController.health);
  fastify.get('/dashboard', surveyController.getDashboard);
  fastify.get('/surveys', surveyController.getSurveys);
  fastify.post('/surveys', surveyController.createSurvey);
  fastify.get('/quotas', surveyController.getQuotas);
}
