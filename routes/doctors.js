const express = require('express');
const router = express.Router();
const db = require('../models/database');

// GET all doctors
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM doctors');
    res.render('doctors', { doctors: result.rows });
  } catch (err) {
    console.error('Error fetching doctors:', err);
    res.status(500).send('Error fetching doctors');
  }
});

// GET form to add new doctor
router.get('/add', (req, res) => {
  res.render('add-doctor');
});

// POST new doctor
router.post('/', async (req, res) => {
  try {
    const { name, specialty, contact } = req.body;
    await db.query(
      'INSERT INTO doctors (name, specialty, contact) VALUES ($1, $2, $3)',
      [name, specialty, contact]
    );
    res.redirect('/doctors');
  } catch (err) {
    console.error('Error creating doctor:', err);
    res.status(500).send('Error creating doctor');
  }
});

// GET doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await db.query('SELECT * FROM doctors WHERE id = $1', [id]);
    const doctor = result.rows[0];
    
    if (!doctor) {
      return res.status(404).send('Doctor not found');
    }
    
    res.render('doctor-detail', { doctor });
  } catch (err) {
    console.error('Error fetching doctor:', err);
    res.status(500).send('Error fetching doctor');
  }
});

// GET edit doctor form
router.get('/:id/edit', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await db.query('SELECT * FROM doctors WHERE id = $1', [id]);
    const doctor = result.rows[0];
    
    if (!doctor) {
      return res.status(404).send('Doctor not found');
    }
    
    res.render('edit-doctor', { doctor });
  } catch (err) {
    console.error('Error fetching doctor:', err);
    res.status(500).send('Error fetching doctor');
  }
});

// PUT update doctor
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { name, specialty, contact } = req.body;
    await db.query(
      'UPDATE doctors SET name = $1, specialty = $2, contact = $3 WHERE id = $4',
      [name, specialty, contact, id]
    );
    res.redirect('/doctors');
  } catch (err) {
    console.error('Error updating doctor:', err);
    res.status(500).send('Error updating doctor');
  }
});

// DELETE doctor
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.query('DELETE FROM doctors WHERE id = $1', [id]);
    res.redirect('/doctors');
  } catch (err) {
    console.error('Error deleting doctor:', err);
    res.status(500).send('Error deleting doctor');
  }
});

module.exports = router;
