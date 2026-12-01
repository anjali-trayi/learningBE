import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { pool } from '../config/pool';
import { generateSurveyCode, mapQuotaRow, mapSurveyRow } from '../helpers/surveyHelper';
import { CreateSurveyDto, Quota, Survey } from '../types';

export const surveyDao = {
  // Get all surveys from MySQL
  async getAllSurveys(): Promise<Survey[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM surveys ORDER BY id DESC'
    );
    return rows.map(mapSurveyRow);
  },

  // Insert a new survey into MySQL
  async createSurvey(data: CreateSurveyDto): Promise<Survey> {
    const [countRows] = await pool.query<RowDataPacket[]>(
      'SELECT COUNT(*) AS count FROM surveys'
    );
    const code = generateSurveyCode(Number(countRows[0]?.count ?? 0));

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO surveys
       (code, title, client_name, method, status, target_responses, completed_responses, incidence_rate, close_date)
       VALUES (?, ?, ?, ?, 'LIVE', ?, 0, ?, ?)`,
      [
        code,
        data.title,
        data.clientName,
        data.method,
        data.targetResponses,
        data.incidenceRate,
        data.closeDate,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM surveys WHERE id = ?',
      [result.insertId]
    );
    return mapSurveyRow(rows[0]);
  },

  // Get all quotas from MySQL
  async getAllQuotas(): Promise<Quota[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM survey_quotas ORDER BY id ASC'
    );
    return rows.map(mapQuotaRow);
  },
};
