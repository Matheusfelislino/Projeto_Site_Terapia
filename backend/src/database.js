const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');
const fs = require('fs');
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const adapter = new FileSync(dbPath);
const db = low(adapter);

function initializeDb() {
  const adminEmail = process.env.ADMIN_EMAIL || 'terapeuta@terapiaintegrativa.com.br';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Terapeuta@2024';

  db.defaults({
    admin: {
      id: uuidv4(),
      email: adminEmail,
      password: bcrypt.hashSync(adminPassword, 10),
      name: 'Terapeuta',
      createdAt: new Date().toISOString()
    },
    patients: [],
    appointments: [],
    files: []
  }).write();

  // Update admin if email changed
  const existingAdmin = db.get('admin').value();
  if (existingAdmin.email !== adminEmail) {
    db.set('admin.email', adminEmail).write();
    db.set('admin.password', bcrypt.hashSync(adminPassword, 10)).write();
  }
}

module.exports = { db, initializeDb };
