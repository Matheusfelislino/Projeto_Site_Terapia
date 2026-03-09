const express = require('express');
const router = express.Router();
const { db } = require('../database');
const { v4: uuidv4 } = require('uuid');
const authMiddleware = require('../middleware/auth');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

router.use(authMiddleware);

// GET /appointments - list all appointments (with optional date filter)
router.get('/', (req, res) => {
  const { startDate, endDate } = req.query;

  // Validate and extract patientId — reject non-UUID values before any use
  let patientId = null;
  if (req.query.patientId !== undefined && req.query.patientId !== '') {
    if (!UUID_RE.test(req.query.patientId)) {
      return res.status(400).json({ error: 'Parâmetro inválido' });
    }
    patientId = req.query.patientId;
  }

  let appointments = db.get('appointments').value();

  if (startDate) {
    appointments = appointments.filter(a => a.date >= startDate);
  }
  if (endDate) {
    appointments = appointments.filter(a => a.date <= endDate);
  }
  if (patientId) {
    appointments = appointments.filter(a => a.patientId === patientId);
  }

  appointments = appointments.sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA - dateB;
  });

  // Enrich with patient names
  const patients = db.get('patients').value();
  appointments = appointments.map(a => {
    const patient = patients.find(p => p.id === a.patientId);
    return {
      ...a,
      patientName: patient ? patient.name : 'Paciente não encontrado'
    };
  });

  res.json(appointments);
});

// GET /appointments/:id
router.get('/:id', (req, res) => {
  const appointment = db.get('appointments').find({ id: req.params.id }).value();
  if (!appointment) {
    return res.status(404).json({ error: 'Atendimento não encontrado' });
  }

  const patient = db.get('patients').find({ id: appointment.patientId }).value();
  res.json({
    ...appointment,
    patientName: patient ? patient.name : 'Paciente não encontrado'
  });
});

// POST /appointments - create appointment
router.post('/', (req, res) => {
  const { patientId, date, time, therapyType, duration, observations, status } = req.body;

  if (!patientId || !date || !time) {
    return res.status(400).json({ error: 'Paciente, data e horário são obrigatórios' });
  }

  const patient = db.get('patients').find({ id: patientId }).value();
  if (!patient) {
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }

  const appointment = {
    id: uuidv4(),
    patientId,
    date,
    time,
    therapyType: therapyType || '',
    duration: duration || 60,
    observations: observations || '',
    status: status || 'agendado',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.get('appointments').push(appointment).write();
  res.status(201).json({ ...appointment, patientName: patient.name });
});

// PUT /appointments/:id - update appointment
router.put('/:id', (req, res) => {
  const appointment = db.get('appointments').find({ id: req.params.id }).value();
  if (!appointment) {
    return res.status(404).json({ error: 'Atendimento não encontrado' });
  }

  const { patientId, date, time, therapyType, duration, observations, status } = req.body;

  const updated = {
    ...appointment,
    patientId: patientId !== undefined ? patientId : appointment.patientId,
    date: date !== undefined ? date : appointment.date,
    time: time !== undefined ? time : appointment.time,
    therapyType: therapyType !== undefined ? therapyType : appointment.therapyType,
    duration: duration !== undefined ? duration : appointment.duration,
    observations: observations !== undefined ? observations : appointment.observations,
    status: status !== undefined ? status : appointment.status,
    updatedAt: new Date().toISOString()
  };

  db.get('appointments').find({ id: req.params.id }).assign(updated).write();

  const patient = db.get('patients').find({ id: updated.patientId }).value();
  res.json({ ...updated, patientName: patient ? patient.name : 'Paciente não encontrado' });
});

// DELETE /appointments/:id
router.delete('/:id', (req, res) => {
  const appointment = db.get('appointments').find({ id: req.params.id }).value();
  if (!appointment) {
    return res.status(404).json({ error: 'Atendimento não encontrado' });
  }

  db.get('appointments').remove({ id: req.params.id }).write();
  res.json({ message: 'Atendimento removido com sucesso' });
});

module.exports = router;
