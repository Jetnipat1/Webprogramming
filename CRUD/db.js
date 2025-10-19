const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',       // ชื่อ user ของคุณ
  host: 'localhost',
  database: 'postgres',   // ชื่อฐานข้อมูล (ตามในภาพ)
  password: 'Jy254727',      // ← รหัสผ่านจริงของคุณ
  port: 5432,
});

module.exports = pool;
