import { surveyDao } from '../dao/surveyDao';
import { calculateDashboardStats } from '../helpers/surveyHelper';
import { CreateSurveyDto, DashboardStats, Quota, Survey } from '../types';

export const surveyService = {
  async getDashboard(): Promise<DashboardStats> {
    const surveys = await surveyDao.getAllSurveys();
    return calculateDashboardStats(surveys);
  },

  async getSurveys(): Promise<Survey[]> {
    return surveyDao.getAllSurveys();
  },

  async createSurvey(data: CreateSurveyDto): Promise<Survey> {
    return surveyDao.createSurvey({
      title: data.title.trim(),
      clientName: data.clientName.trim(),
      method: data.method,
      targetResponses: Number(data.targetResponses),
      incidenceRate: Number(data.incidenceRate || 60),
      closeDate: String(data.closeDate),
    });
  },

  async getQuotas(): Promise<Quota[]> {
    return surveyDao.getAllQuotas();
  },
};
