const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { db } = require('../database');
const { v4: uuidv4 } = require('uuid');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validateIds(req, res, next) {
  const { patientId, fileId } = req.params;
  if (patientId && !UUID_RE.test(patientId)) {
    return res.status(400).json({ error: 'ID de paciente inválido' });
  }
  if (fileId && !UUID_RE.test(fileId)) {
    return res.status(400).json({ error: 'ID de arquivo inválido' });
  }
  next();
}

router.use(validateIds);

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const patientDir = path.join(uploadsDir, req.params.patientId);
    if (!fs.existsSync(patientDir)) {
      fs.mkdirSync(patientDir, { recursive: true });
    }
    cb(null, patientDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}_${file.originalname}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Tipo de arquivo não permitido'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// GET /files/:patientId - list files for patient
router.get('/:patientId', (req, res) => {
  // Inline UUID validation before any DB/filesystem access
  const patientId = UUID_RE.test(req.params.patientId) ? req.params.patientId : null;
  if (!patientId) return res.status(400).json({ error: 'ID de paciente inválido' });

  const patient = db.get('patients').find({ id: patientId }).value();
  if (!patient) {
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }

  const files = db.get('files')
    .filter({ patientId })
    .sortBy('uploadedAt')
    .value()
    .reverse();

  res.json(files);
});

// POST /files/:patientId/upload - upload file
router.post('/:patientId/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Nenhum arquivo enviado' });
  }

  const patient = db.get('patients').find({ id: req.params.patientId }).value();
  if (!patient) {
    fs.unlinkSync(req.file.path);
    return res.status(404).json({ error: 'Paciente não encontrado' });
  }

  const fileRecord = {
    id: uuidv4(),
    patientId: req.params.patientId,
    originalName: req.file.originalname,
    fileName: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    uploadedAt: new Date().toISOString()
  };

  db.get('files').push(fileRecord).write();
  res.status(201).json(fileRecord);
});

// GET /files/:patientId/download/:fileId - download file
router.get('/:patientId/download/:fileId', (req, res) => {
  // Inline UUID validation before any DB/filesystem access
  const patientId = UUID_RE.test(req.params.patientId) ? req.params.patientId : null;
  const fileId = UUID_RE.test(req.params.fileId) ? req.params.fileId : null;
  if (!patientId || !fileId) return res.status(400).json({ error: 'ID inválido' });

  const fileRecord = db.get('files').find({ id: fileId, patientId }).value();
  if (!fileRecord) {
    return res.status(404).json({ error: 'Arquivo não encontrado' });
  }

  const filePath = path.join(uploadsDir, patientId, fileRecord.fileName);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Arquivo não encontrado no servidor' });
  }

  res.download(filePath, fileRecord.originalName);
});

// DELETE /files/:patientId/:fileId - delete file
router.delete('/:patientId/:fileId', (req, res) => {
  const fileRecord = db.get('files').find({ id: req.params.fileId, patientId: req.params.patientId }).value();
  if (!fileRecord) {
    return res.status(404).json({ error: 'Arquivo não encontrado' });
  }

  const filePath = path.join(uploadsDir, req.params.patientId, fileRecord.fileName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  db.get('files').remove({ id: req.params.fileId }).write();
  res.json({ message: 'Arquivo removido com sucesso' });
});

module.exports = router;
