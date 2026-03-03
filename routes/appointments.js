const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET all appointments
router.get('/', async (req, res) => {
  try {
    const result = await db.query(`SELECT appointments.*, patients.name AS patient_name, doctors.name AS doctor_name
          FROM appointments
          JOIN patients ON appointments.patient_id = patients.id
          JOIN doctors ON appointments.doctor_id = doctors.id`);
    res.render('appointments', { appointments: result.rows });
  } catch (err) {
    console.error('Error fetching appointments:', err);
    res.status(500).send('Error fetching appointments');
  }
});

// GET form to add new appointment
router.get('/add', async (req, res) => {
  try {
    const patientsResult = await db.query('SELECT * FROM patients');
    const doctorsResult = await db.query('SELECT * FROM doctors');
    res.render('add-appointment', { patients: patientsResult.rows, doctors: doctorsResult.rows });
  } catch (err) {
    console.error('Error fetching form data:', err);
    res.status(500).send('Error loading form');
  }
});

// POST new appointment
router.post('/', async (req, res) => {
  try {
    const { patient_id, doctor_id, date, time, reason } = req.body;
    await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, date, time, reason) VALUES ($1, $2, $3, $4, $5)',
      [patient_id, doctor_id, date, time, reason]
    );
    res.redirect('/appointments');
  } catch (err) {
    console.error('Error creating appointment:', err);
    res.status(500).send('Error creating appointment');
  }
});

// GET appointment by ID
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await db.query(`SELECT appointments.*, patients.name AS patient_name, doctors.name AS doctor_name
          FROM appointments
          JOIN patients ON appointments.patient_id = patients.id
          JOIN doctors ON appointments.doctor_id = doctors.id
          WHERE appointments.id = $1`, [id]);
    const appointment = result.rows[0];
    
    if (!appointment) {
      return res.status(404).send('Appointment not found');
    }
    
    res.render('appointment-detail', { appointment });
  } catch (err) {
    console.error('Error fetching appointment:', err);
    res.status(500).send('Error fetching appointment');
  }
});

// GET edit appointment form
router.get('/:id/edit', async (req, res) => {
  try {
    const id = req.params.id;
    const appointmentResult = await db.query('SELECT * FROM appointments WHERE id = $1', [id]);
    const appointment = appointmentResult.rows[0];
    
    if (!appointment) {
      return res.status(404).send('Appointment not found');
    }
    
    const patientsResult = await db.query('SELECT * FROM patients');
    const doctorsResult = await db.query('SELECT * FROM doctors');
    
    res.render('edit-appointment', { 
      appointment, 
      patients: patientsResult.rows, 
      doctors: doctorsResult.rows 
    });
  } catch (err) {
    console.error('Error fetching appointment:', err);
    res.status(500).send('Error fetching appointment');
  }
});

// PUT update appointment
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { patient_id, doctor_id, date, time, reason } = req.body;
    await db.query(
      'UPDATE appointments SET patient_id = $1, doctor_id = $2, date = $3, time = $4, reason = $5 WHERE id = $6',
      [patient_id, doctor_id, date, time, reason, id]
    );
    res.redirect('/appointments');
  } catch (err) {
    console.error('Error updating appointment:', err);
    res.status(500).send('Error updating appointment');
  }
});

// DELETE appointment
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.query('DELETE FROM appointments WHERE id = $1', [id]);
    res.redirect('/appointments');
  } catch (err) {
    console.error('Error deleting appointment:', err);
    res.status(500).send('Error deleting appointment');
  }
});

module.exports = router;
