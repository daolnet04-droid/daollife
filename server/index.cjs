const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = 3003;
const JWT_SECRET = 'tongsinjikgu-secret-key-2025';

// Track last reset date
let lastResetDate = null;

// Helper function to get Korean time
const getKoreanTime = () => {
  const now = new Date();
  // Korea is UTC+9
  const koreaTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
  return koreaTime.toISOString().slice(0, 19).replace('T', ' ');
};

// Helper function to get Korean date (YYYY-MM-DD)
const getKoreanDate = () => {
  const now = new Date();
  const koreaTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
  return koreaTime.toISOString().slice(0, 10);
};

// Helper function to get yesterday's date (YYYY-MM-DD)
const getYesterdayDate = () => {
  const now = new Date();
  const koreaTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
  const yesterday = new Date(koreaTime);
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().slice(0, 10);
};

// Helper function to get Korean time object
const getKoreanTimeObject = () => {
  const now = new Date();
  const koreaTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
  return koreaTime;
};

// Check and reset daily stats at midnight (KST)
const checkDailyReset = () => {
  const koreaTime = getKoreanTimeObject();
  const currentDate = koreaTime.toISOString().slice(0, 10);
  const currentHour = koreaTime.getHours();
  const currentMinute = koreaTime.getMinutes();
  
  // If it's past midnight (00:00) and date has changed
  if (lastResetDate !== currentDate && currentHour === 0 && currentMinute < 5) {
    console.log(`[${getKoreanTime()}] Daily reset: New day started - ${currentDate}`);
    lastResetDate = currentDate;
    // Stats are calculated on-the-fly based on date, so no manual reset needed
    // The "today" count will automatically use the new date
  } else if (!lastResetDate) {
    // Initialize on first run
    lastResetDate = currentDate;
  }
};

// Check every minute for midnight reset
setInterval(checkDailyReset, 60000); // Check every minute
checkDailyReset(); // Initial check

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new Database(path.join(__dirname, 'database.sqlite'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    carrier TEXT NOT NULL,
    products TEXT NOT NULL,
    created_at TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    notes TEXT DEFAULT ''
  )
`);

// Migrate existing table if needed (add new columns if they don't exist)
try {
  db.exec(`ALTER TABLE leads ADD COLUMN name TEXT DEFAULT ''`);
} catch (e) {
  // Column already exists
}
try {
  db.exec(`ALTER TABLE leads ADD COLUMN carrier TEXT DEFAULT ''`);
} catch (e) {
  // Column already exists
}
try {
  db.exec(`ALTER TABLE leads ADD COLUMN products TEXT DEFAULT ''`);
} catch (e) {
  // Column already exists
}
try {
  db.exec(`ALTER TABLE leads ADD COLUMN ip_address TEXT DEFAULT ''`);
} catch (e) {
  // Column already exists
}

db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TEXT NOT NULL
  )
`);

// Create default admin if not exists
const adminExists = db.prepare('SELECT * FROM admins WHERE username = ?').get('admin');
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin1234', 10);
  db.prepare('INSERT INTO admins (username, password, created_at) VALUES (?, ?, ?)').run('admin', hashedPassword, getKoreanTime());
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

// Helper function to get client IP
const getClientIP = (req) => {
  // Check for forwarded IP (from proxy/load balancer)
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    // x-forwarded-for can contain multiple IPs, take the first one
    return forwarded.split(',')[0].trim();
  }
  // Check for real IP header
  if (req.headers['x-real-ip']) {
    return req.headers['x-real-ip'];
  }
  // Fallback to connection remote address
  return req.connection?.remoteAddress || req.socket?.remoteAddress || req.ip || 'unknown';
};

// Submit lead (form submission)
app.post('/api/leads', (req, res) => {
  const { name, contact, carrier, products } = req.body;
  
  if (!name || !contact) {
    return res.status(400).json({ error: '이름과 연락처를 입력해주세요' });
  }
  
  if (!carrier) {
    return res.status(400).json({ error: '통신사를 선택해주세요' });
  }
  
  if (!products || products.length === 0) {
    return res.status(400).json({ error: '상품을 선택해주세요' });
  }
  
  // Clean phone number
  const cleanPhone = contact.replace(/[^0-9]/g, '');
  
  if (cleanPhone.length < 10 || cleanPhone.length > 11) {
    return res.status(400).json({ error: '올바른 휴대폰 번호를 입력해주세요' });
  }
  
  // Get client IP address
  const clientIP = getClientIP(req);
  
  try {
    // Convert products array to JSON string
    const productsJson = JSON.stringify(products);
    
    const stmt = db.prepare('INSERT INTO leads (name, phone, carrier, products, ip_address, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(name, cleanPhone, carrier, productsJson, clientIP, getKoreanTime());
    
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
    
    // Calculate duplicate count for each phone number
    const phoneCounts = {};
    leads.forEach((lead) => {
      phoneCounts[lead.phone] = (phoneCounts[lead.phone] || 0) + 1;
    });
    
    // Add duplicate count to each lead
    const leadsWithCount = leads.map((lead) => ({
      ...lead,
      duplicate_count: phoneCounts[lead.phone] || 1
    }));
    
    res.json({ leads: leadsWithCount });
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Update lead notes
app.put('/api/admin/leads/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { notes } = req.body;
  
  try {
    const stmt = db.prepare('UPDATE leads SET notes = ? WHERE id = ?');
    stmt.run(notes || '', id);
    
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

// Get dashboard stats (중복 제외)
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  try {
    const todayDate = getKoreanDate();
    const now = new Date();
    const koreaTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));
    const currentHour = koreaTime.getHours();
    const currentMinute = koreaTime.getMinutes();
    
    // 전체 신청 (모든 데이터, 중복 포함)
    const total = db.prepare(`
      SELECT COUNT(*) as count FROM leads
    `).get();
    
    // 중복 DB 계산을 위한 시간 범위 (18시 30분 기준 24시간)
    const twentyFourHoursAgo = new Date(koreaTime.getTime() - (24 * 60 * 60 * 1000));
    const startDate = twentyFourHoursAgo.toISOString().slice(0, 10);
    const startTime = `${startDate} 18:30:00`;
    const endTime = koreaTime.toISOString().slice(0, 19).replace('T', ' ');
    
    // 전일 DB (어제 18:30 ~ 23:59:59, 중복 제외)
    const yesterdayDate = getYesterdayDate();
    const yesterdayStart = `${yesterdayDate} 18:30:00`;
    const yesterdayEnd = `${yesterdayDate} 23:59:59`;
    
    const previousDayDB = db.prepare(`
      SELECT COUNT(DISTINCT phone) as count FROM leads 
      WHERE created_at >= ? AND created_at <= ?
    `).get(yesterdayStart, yesterdayEnd);
    
    // 연락완료 (중복 제외)
    const contacted = db.prepare(`
      SELECT COUNT(DISTINCT phone) as count FROM leads 
      WHERE status = 'contacted'
    `).get();
    
    // 당일 DB (오늘 0시 ~ 18시 30분, 중복 제외)
    const todayStart = `${todayDate} 00:00:00`;
    const todayEnd = `${todayDate} 18:30:00`;
    const today = db.prepare(`
      SELECT COUNT(DISTINCT phone) as count FROM leads 
      WHERE created_at >= ? AND created_at <= ?
    `).get(todayStart, todayEnd);
    
    // 중복 DB (18시 30분 기준 24시간, 중복 갯수)
    // 전체 카운트 - 중복 제외 카운트 = 중복 갯수
    const duplicateTotal = db.prepare(`
      SELECT COUNT(*) as count FROM leads 
      WHERE created_at >= ? AND created_at <= ?
    `).get(startTime, endTime);
    
    const duplicateDistinct = db.prepare(`
      SELECT COUNT(DISTINCT phone) as count FROM leads 
      WHERE created_at >= ? AND created_at <= ?
    `).get(startTime, endTime);
    
    const duplicateDB = (duplicateTotal.count || 0) - (duplicateDistinct.count || 0);
    
    // 실제 DB (당일 DB + 전일 DB의 합)
    const actualDB = (today.count || 0) + (previousDayDB.count || 0);
    
    res.json({
      total: total.count,
      previousDayDB: previousDayDB.count,
      contacted: contacted.count,
      actualDB: actualDB,
      today: today.count,
      duplicateDB: duplicateDB
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 API Server running on http://0.0.0.0:${PORT}`);
  console.log(`📅 Current Korean Time: ${getKoreanTime()}`);
});
