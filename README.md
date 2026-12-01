# MarketPulse Survey Backend (`learningBE`)

Simple, human-readable **Fastify + TypeScript + MySQL** backend following the **Route → Controller → Service → DAO + Helper** pattern.

## Folder Structure

- `src/routes/surveyRoutes.ts` — Fastify API routes
- `src/controllers/surveyController.ts` — HTTP request & response handling
- `src/services/surveyService.ts` — Business logic
- `src/dao/surveyDao.ts` — MySQL SQL queries
- `src/helpers/surveyHelper.ts` — Row mappers & dashboard KPI helpers
- `src/db.ts` — MySQL connection pool & auto-table setup

## API Endpoints

- `GET /api/health` — Server & MySQL connection status
- `GET /api/dashboard` — Survey KPI counts
- `GET /api/surveys` — List all surveys from MySQL
- `POST /api/surveys` — Save a new survey into MySQL
- `GET /api/quotas` — List demographic quotas from MySQL
