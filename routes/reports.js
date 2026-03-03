const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Reports page
router.get('/', async (req, res) => {
  try {
    // Get patient count
    const patientCountResult = await db.query('SELECT COUNT(*) as count FROM patients');
    const patientCount = parseInt(patientCountResult.rows[0].count);

    // Get doctor count
    const doctorCountResult = await db.query('SELECT COUNT(*) as count FROM doctors');
    const doctorCount = parseInt(doctorCountResult.rows[0].count);

    // Get appointment count
    const appointmentCountResult = await db.query('SELECT COUNT(*) as count FROM appointments');
    const appointmentCount = parseInt(appointmentCountResult.rows[0].count);

    // Get recent patients
    const recentPatientsResult = await db.query('SELECT * FROM patients ORDER BY created_at DESC LIMIT 5');

    // Get upcoming appointments
    const upcomingAppointmentsResult = await db.query(`SELECT appointments.*, patients.name AS patient_name, doctors.name AS doctor_name
                  FROM appointments
                  JOIN patients ON appointments.patient_id = patients.id
                  JOIN doctors ON appointments.doctor_id = doctors.id
                  WHERE date >= CURRENT_DATE
                  ORDER BY date ASC, time ASC LIMIT 5`);

    res.render('reports', {
      patientCount,
      doctorCount,
      appointmentCount,
      recentPatients: recentPatientsResult.rows,
      upcomingAppointments: upcomingAppointmentsResult.rows
    });
  } catch (err) {
    console.error('Error fetching reports:', err);
    res.status(500).send('Error fetching reports');
  }
});

module.exports = router;
