const { Pool } = require('pg');

// Database setup - uses environment variables with fallback to defaults
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'hrms',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'mwibwe',
});

pool.on('connect', () => {
  console.log('Connected to the PostgreSQL database.');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Create tables
const createTables = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role VARCHAR(50) DEFAULT 'staff'
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS patients (
        id SERIAL PRIMARY KEY,
        registration_no VARCHAR(50) UNIQUE,
        name VARCHAR(255) NOT NULL,
        sex VARCHAR(20),
        age INTEGER,
        residential_address TEXT,
        occupation VARCHAR(255),
        nok_contact TEXT,
        nrc VARCHAR(50),
        religion VARCHAR(100),
        phone_no VARCHAR(50),
        contact VARCHAR(255),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Add new columns to existing table if they don't exist (migration)
    const alterQueries = [
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS registration_no VARCHAR(50)",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS sex VARCHAR(20)",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS residential_address TEXT",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS occupation VARCHAR(255)",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS nok_contact TEXT",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS nrc VARCHAR(50)",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS religion VARCHAR(100)",
      "ALTER TABLE patients ADD COLUMN IF NOT EXISTS phone_no VARCHAR(50)"
    ];

    for (const query of alterQueries) {
      try {
        await client.query(query);
      } catch (err) {
        // Column might already exist, continue
        console.log('Migration note:', err.message);
      }
    }

    // Add unique constraint to registration_no if not exists
    try {
      await client.query(`
        DO $$ 
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_constraint WHERE conname = 'patients_registration_no_key'
          ) THEN
            ALTER TABLE patients ADD CONSTRAINT patients_registration_no_key UNIQUE (registration_no);
          END IF;
        END $$;
      `);
    } catch (err) {
      console.log('Constraint note:', err.message);
    }

    await client.query(`
      CREATE TABLE IF NOT EXISTS doctors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        specialty VARCHAR(255),
        contact VARCHAR(255)
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        patient_id INTEGER REFERENCES patients(id),
        doctor_id INTEGER REFERENCES doctors(id),
        date DATE,
        time TIME,
        reason TEXT
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS admissions (
        id SERIAL PRIMARY KEY,
        patient_id INTEGER NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
        admitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        discharged_at TIMESTAMPTZ,
        reason TEXT NOT NULL,
        notes TEXT
      )
    `);

    // Helpful indexes (safe if already exist)
    try {
      await client.query('CREATE INDEX IF NOT EXISTS admissions_patient_id_idx ON admissions(patient_id)');
      await client.query('CREATE INDEX IF NOT EXISTS admissions_patient_admitted_at_idx ON admissions(patient_id, admitted_at DESC)');
    } catch (err) {
      console.log('Index note:', err.message);
    }

    // Insert default admin user if not exists
    const res = await client.query('SELECT id FROM users WHERE username = $1', ['admin']);
    if (res.rows.length === 0) {
      const bcrypt = require('bcrypt');
      const hash = await bcrypt.hash('admin123', 10);
      await client.query('INSERT INTO users (username, password, role) VALUES ($1, $2, $3)', ['admin', hash, 'admin']);
    }
  } finally {
    client.release();
  }
};

createTables().catch(console.error);

module.exports = pool;
