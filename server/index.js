const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'tongsinjikgu-secret-key-2025';

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new Database(path.join(__dirname, 'database.sqlite'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    phone TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'pending',
    notes TEXT DEFAULT ''
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create default admin if not exists
const adminExists = db.prepare('SELECT * FROM admins WHERE username = ?').get('admin');
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin1234', 10);
  db.prepare('INSERT INTO admins (username, password) VALUES (?, ?)').run('admin', hashedPassword);
  console.log('Default admin created: admin / admin1234');
}

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: '인증이 필요합니다' });
  }
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: '유효하지 않은 토큰입니다' });
    }
    req.user = user;
    next();
  });
};

// ===================
// Public API Routes
// ===================

// Submit lead (form submission)
app.post('/api/leads', (req, res) => {
  const { phone } = req.body;
  
  if (!phone) {
    return res.status(400).json({ error: '휴대폰 번호를 입력해주세요' });
  }
  
  // Clean phone number
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  
  if (cleanPhone.length < 10 || cleanPhone.length > 11) {
    return res.status(400).json({ error: '올바른 휴대폰 번호를 입력해주세요' });
  }
  
  try {
    const stmt = db.prepare('INSERT INTO leads (phone) VALUES (?)');
    const result = stmt.run(cleanPhone);
    
    res.json({ 
      success: true, 
      message: '상담 신청이 완료되었습니다. 곧 연락드리겠습니다!',
      id: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Error inserting lead:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// ===================
// Auth Routes
// ===================

// Admin login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: '아이디와 비밀번호를 입력해주세요' });
  }
  
  const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
  
  if (!admin || !bcrypt.compareSync(password, admin.password)) {
    return res.status(401).json({ error: '아이디 또는 비밀번호가 일치하지 않습니다' });
  }
  
  const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, { expiresIn: '24h' });
  
  res.json({ 
    success: true, 
    token,
    username: admin.username 
  });
});

// ===================
// Protected Admin Routes
// ===================

// Get all leads
app.get('/api/admin/leads', authenticateToken, (req, res) => {
  try {
    const leads = db.prepare(`
      SELECT * FROM leads 
      ORDER BY created_at DESC
    `).all();
    
    res.json({ leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Update lead status
app.put('/api/admin/leads/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  
  try {
    const stmt = db.prepare('UPDATE leads SET status = ?, notes = ? WHERE id = ?');
    stmt.run(status || 'pending', notes || '', id);
    
    res.json({ success: true, message: '업데이트 되었습니다' });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Delete lead
app.delete('/api/admin/leads/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  
  try {
    const stmt = db.prepare('DELETE FROM leads WHERE id = ?');
    stmt.run(id);
    
    res.json({ success: true, message: '삭제되었습니다' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Get dashboard stats
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  try {
    const total = db.prepare('SELECT COUNT(*) as count FROM leads').get();
    const pending = db.prepare("SELECT COUNT(*) as count FROM leads WHERE status = 'pending'").get();
    const contacted = db.prepare("SELECT COUNT(*) as count FROM leads WHERE status = 'contacted'").get();
    const completed = db.prepare("SELECT COUNT(*) as count FROM leads WHERE status = 'completed'").get();
    const today = db.prepare(`
      SELECT COUNT(*) as count FROM leads 
      WHERE date(created_at) = date('now')
    `).get();
    
    res.json({
      total: total.count,
      pending: pending.count,
      contacted: contacted.count,
      completed: completed.count,
      today: today.count
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API Server running on http://0.0.0.0:${PORT}`);
});

