const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { v4: uuidv4 } = require('uuid');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// GET /patients - list all patients
router.get('/', (req, res) => {
  const patients = db.get('patients').sortBy('name').value();
  res.json(patients);
});

// GET /patients/:id - get single patient
router.get('/:id', (req, res) => {
  const patient = db.get('patients').find({ id: req.params.id }).value();
  if (!patient) {
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }
  res.json(patient);
});

// POST /patients - create patient
router.post('/', (req, res) => {
  const { name, phone, email, birthDate, address, observations } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'O nome do paciente é obrigatório' });
  }

  const patient = {
    id: uuidv4(),
    name: name.trim(),
    phone: phone || '',
    email: email || '',
    birthDate: birthDate || '',
    address: address || '',
    observations: observations || '',
    clinicalNotes: '',
    techniques: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.get('patients').push(patient).write();
  res.status(201).json(patient);
});

// PUT /patients/:id - update patient
router.put('/:id', (req, res) => {
  const patient = db.get('patients').find({ id: req.params.id }).value();
  if (!patient) {
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }

  const { name, phone, email, birthDate, address, observations, clinicalNotes, techniques } = req.body;

  const updatedPatient = {
    ...patient,
    name: name !== undefined ? name.trim() : patient.name,
    phone: phone !== undefined ? phone : patient.phone,
    email: email !== undefined ? email : patient.email,
    birthDate: birthDate !== undefined ? birthDate : patient.birthDate,
    address: address !== undefined ? address : patient.address,
    observations: observations !== undefined ? observations : patient.observations,
    clinicalNotes: clinicalNotes !== undefined ? clinicalNotes : patient.clinicalNotes,
    techniques: techniques !== undefined ? techniques : patient.techniques,
    updatedAt: new Date().toISOString()
  };

  db.get('patients').find({ id: req.params.id }).assign(updatedPatient).write();
  res.json(updatedPatient);
});

// DELETE /patients/:id - delete patient
router.delete('/:id', (req, res) => {
  const patient = db.get('patients').find({ id: req.params.id }).value();
  if (!patient) {
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }

  db.get('patients').remove({ id: req.params.id }).write();
  // Also remove associated appointments and files
  db.get('appointments').remove({ patientId: req.params.id }).write();
  db.get('files').remove({ patientId: req.params.id }).write();

  res.json({ message: 'Paciente removido com sucesso' });
});

module.exports = router;
