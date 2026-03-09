const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db } = require('../database');

// POST /auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios' });
  }

  const admin = db.get('admin').value();

  if (!admin || admin.email !== email) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }

  const passwordMatch = bcrypt.compareSync(password, admin.password);
  if (!passwordMatch) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email, name: admin.name },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    admin: {
      id: admin.id,
      email: admin.email,
      name: admin.name
    }
  });
});

// POST /auth/change-password
router.post('/change-password', require('../middleware/auth'), (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Senha atual e nova senha são obrigatórias' });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'A nova senha deve ter pelo menos 8 caracteres' });
  }

  const admin = db.get('admin').value();
  const passwordMatch = bcrypt.compareSync(currentPassword, admin.password);

  if (!passwordMatch) {
    return res.status(401).json({ error: 'Senha atual incorreta' });
  }

  const hashedPassword = bcrypt.hashSync(newPassword, 10);
  db.set('admin.password', hashedPassword).write();

  res.json({ message: 'Senha alterada com sucesso' });
});

// GET /auth/me
router.get('/me', require('../middleware/auth'), (req, res) => {
  const admin = db.get('admin').value();
  res.json({
    id: admin.id,
    email: admin.email,
    name: admin.name
  });
});

module.exports = router;
