-- Flyway baseline migration: create patients table
CREATE TABLE IF NOT EXISTS patient (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  registration_no VARCHAR(50),
  sex VARCHAR(10),
  age VARCHAR(10),
  residential_address VARCHAR(500),
  ward VARCHAR(100),
  occupation VARCHAR(255),
  nok VARCHAR(255),
  nok_contact VARCHAR(20),
  nrc VARCHAR(50),
  religion VARCHAR(100),
  phone VARCHAR(20) NOT NULL,
  admitted BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_patient_phone ON patient(phone);
CREATE INDEX IF NOT EXISTS idx_patient_nrc ON patient(nrc);
CREATE INDEX IF NOT EXISTS idx_patient_registration ON patient(registration_no);

-- Admission history table for tracking patient admissions
CREATE TABLE IF NOT EXISTS admission_history (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT NOT NULL,
  admission_date TIMESTAMP NOT NULL,
  discharge_date TIMESTAMP,
  reason VARCHAR(500),
  ward VARCHAR(100),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_admission_patient FOREIGN KEY (patient_id) REFERENCES patient(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_admission_patient_id ON admission_history(patient_id);
CREATE INDEX IF NOT EXISTS idx_admission_date ON admission_history(admission_date);
CREATE INDEX IF NOT EXISTS idx_admission_status ON admission_history(status);
