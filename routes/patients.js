const express = require('express');
const router = express.Router();
const pool = require('../models/database');

// GET all patients with search
router.get('/', async (req, res) => {
  const search = req.query.search || '';
  let query = 'SELECT * FROM patients';
  let params = [];

  if (search) {
    query += ' WHERE name LIKE $1 OR contact LIKE $2 OR phone_no LIKE $3';
    params = [`%${search}%`, `%${search}%`, `%${search}%`];
  }

  query += ' ORDER BY created_at DESC';

  try {
    const result = await pool.query(query, params);
    res.render('patients', { patients: result.rows, search });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error retrieving patients.');
  }
});

// GET form to add new patient
router.get('/add', (req, res) => {
  res.render('add-patient');
});

// POST new patient
router.post('/', async (req, res) => {
  const { name, age, gender, contact, address, phone_no, sex, residential_address, occupation, nok_contact, nrc, religion } = req.body;
  const query = 'INSERT INTO patients (name, age, gender, contact, address, phone_no, sex, residential_address, occupation, nok_contact, nrc, religion) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)';
  const params = [name, age, gender, contact, address, phone_no, sex, residential_address, occupation, nok_contact, nrc, religion];

  try {
    await pool.query(query, params);
    res.redirect('/patients');
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Failed to add new patient.');
  }
});

// GET patient by ID
router.get('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.query('SELECT * FROM patients WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).send('Patient not found.');
    }
    
    // Get admission history
    let admissions = [];
    let lastAdmission = null;
    
    try {
      const admissionsResult = await pool.query(
        'SELECT * FROM admissions WHERE patient_id = $1 ORDER BY admitted_at DESC',
        [id]
      );
      admissions = admissionsResult.rows;
      if (admissions.length > 0) {
        lastAdmission = admissions[0];
      }
    } catch (admissionErr) {
      console.log('No admissions table or error:', admissionErr.message);
    }
    
    res.render('patient-detail', { 
      patient: result.rows[0],
      lastAdmission,
      admissions
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error retrieving patient details.');
  }
});

// GET edit patient form
router.get('/:id/edit', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.query('SELECT * FROM patients WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).send('Patient not found.');
    }
    res.render('edit-patient', { patient: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error retrieving patient details.');
  }
});

// PUT update patient
router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const { registration_no, name, age, gender, contact, address, phone_no, sex, residential_address, occupation, nok_contact, nrc, religion } = req.body;
  const query = 'UPDATE patients SET registration_no = $1, name = $2, age = $3, gender = $4, contact = $5, address = $6, phone_no = $7, sex = $8, residential_address = $9, occupation = $10, nok_contact = $11, nrc = $12, religion = $13 WHERE id = $14';
  const params = [registration_no, name, age, gender, contact, address, phone_no, sex, residential_address, occupation, nok_contact, nrc, religion, id];

  try {
    await pool.query(query, params);
    res.redirect('/patients');
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Failed to update patient details.');
  }
});

// DELETE patient
router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM patients WHERE id = $1', [id]);
    res.redirect('/patients');
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Failed to delete patient.');
  }
});

// POST new admission
router.post('/:id/admissions', async (req, res) => {
  const patientId = req.params.id;
  const { reason, notes } = req.body;
  
  try {
    await pool.query(
      'INSERT INTO admissions (patient_id, reason, notes, admitted_at) VALUES ($1, $2, $3, NOW())',
      [patientId, reason, notes]
    );
    res.redirect(`/patients/${patientId}`);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Failed to admit patient.');
  }
});

// POST discharge patient
router.post('/:id/admissions/:admissionId/discharge', async (req, res) => {
  const patientId = req.params.id;
  const admissionId = req.params.admissionId;
  const { discharge_notes } = req.body;
  
  try {
    await pool.query(
      'UPDATE admissions SET discharged_at = NOW(), discharge_notes = $1 WHERE id = $2',
      [discharge_notes, admissionId]
    );
    res.redirect(`/patients/${patientId}`);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Failed to discharge patient.');
  }
});

module.exports = router;
