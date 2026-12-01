import { RowDataPacket } from 'mysql2/promise';
import { DashboardStats, Quota, Survey } from '../types';

// Convert a MySQL row from `surveys` into a clean Survey object
export function mapSurveyRow(row: RowDataPacket): Survey {
  return {
    id: Number(row.id),
    code: String(row.code),
    title: String(row.title),
    clientName: String(row.client_name),
    method: row.method,
    status: row.status,
    targetResponses: Number(row.target_responses),
    completedResponses: Number(row.completed_responses),
    incidenceRate: Number(row.incidence_rate),
    closeDate:
      row.close_date instanceof Date
        ? row.close_date.toISOString().slice(0, 10)
        : String(row.close_date).slice(0, 10),
  };
}

// Convert a MySQL row from `survey_quotas` into a clean Quota object
export function mapQuotaRow(row: RowDataPacket): Quota {
  return {
    id: Number(row.id),
    surveyCode: String(row.survey_code),
    segment: String(row.segment),
    target: Number(row.target),
    completed: Number(row.completed),
  };
}

// Generate a clean survey code like SRV-104
export function generateSurveyCode(existingCount: number): string {
  const randomSuffix = Math.floor(10 + Math.random() * 89);
  return `SRV-${100 + existingCount + 1}${randomSuffix}`.slice(0, 8);
}

// Compute dashboard KPI totals from a list of surveys
export function calculateDashboardStats(surveys: Survey[]): DashboardStats {
  const totalSurveys = surveys.length;
  const liveSurveys = surveys.filter((s) => s.status === 'LIVE').length;
  const totalCompletes = surveys.reduce((sum, s) => sum + s.completedResponses, 0);
  const avgIncidenceRate = totalSurveys
    ? Math.round(surveys.reduce((sum, s) => sum + s.incidenceRate, 0) / totalSurveys)
    : 0;

  return {
    totalSurveys,
    liveSurveys,
    totalCompletes,
    avgIncidenceRate,
  };
}
