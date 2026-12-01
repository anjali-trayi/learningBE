-- MySQL Schema for Market Research Surveys (Database: testanjali)

CREATE TABLE IF NOT EXISTS surveys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  client_name VARCHAR(150) NOT NULL,
  method ENUM('Online (CAWI)', 'Phone (CATI)', 'Field (CAPI)') NOT NULL,
  status ENUM('LIVE', 'PAUSED', 'COMPLETED', 'DRAFT') NOT NULL DEFAULT 'LIVE',
  target_responses INT NOT NULL,
  completed_responses INT NOT NULL DEFAULT 0,
  incidence_rate INT NOT NULL DEFAULT 60,
  close_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS survey_quotas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  survey_code VARCHAR(20) NOT NULL,
  segment VARCHAR(150) NOT NULL,
  target INT NOT NULL,
  completed INT NOT NULL DEFAULT 0
);
